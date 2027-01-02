<?php
// POST /pay/create-order.php
// Body: {order_id, items:[{id,qty}], customer:{name,mobile,email}}
// Returns: {payment_session_id, order_id, amount} or {error}
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') pvc_json_out(['error' => 'Method not allowed'], 405);

$in = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($in)) pvc_json_out(['error' => 'Bad request'], 400);

$orderId = (string)($in['order_id'] ?? '');
if (!preg_match('/^PVC[0-9]{8,14}$/', $orderId)) pvc_json_out(['error' => 'Invalid order id'], 422);

$items = $in['items'] ?? [];
if (!is_array($items) || !$items) pvc_json_out(['error' => 'Cart is empty'], 422);

$amount = pvc_amount_for($items);
if ($amount === null) pvc_json_out(['error' => 'Could not price this order'], 422);

$cust = is_array($in['customer'] ?? null) ? $in['customer'] : [];
$name = trim((string)($cust['name'] ?? ''));
$mobile = preg_replace('/\D/', '', (string)($cust['mobile'] ?? ''));
$email = trim((string)($cust['email'] ?? ''));
if (strlen($mobile) !== 10) pvc_json_out(['error' => 'Valid mobile required'], 422);
if ($email === '') $email = 'guest@premiumvipcollections.com';

// Already paid? Don't charge twice.
$row = pvc_db()->prepare('SELECT status FROM orders WHERE order_id = ?');
$row->execute([$orderId]);
if ($row->fetchColumn() === 'paid') pvc_json_out(['error' => 'already_paid', 'order_id' => $orderId], 409);

pvc_db()->prepare('INSERT INTO orders (order_id, amount, status, customer) VALUES (?,?,"pending",?)
    ON CONFLICT(order_id) DO UPDATE SET amount = excluded.amount, customer = excluded.customer')
    ->execute([$orderId, $amount, json_encode(['name' => $name, 'mobile' => $mobile, 'email' => $email])]);

$payload = [
    'order_id' => $orderId,
    'order_amount' => round($amount, 2),
    'order_currency' => 'INR',
    'customer_details' => [
        'customer_id' => 'cust_' . $mobile,
        'customer_name' => $name !== '' ? $name : 'Customer',
        'customer_phone' => $mobile,
        'customer_email' => $email,
    ],
    'order_meta' => ['return_url' => str_replace('{order_id}', $orderId, PVC_RETURN_URL)],
];

$res = pvc_cf('POST', '/orders', $payload);

// Duplicate order id at Cashfree: fetch the existing order and reuse its session.
if (($res['_http'] ?? 0) === 409 || (isset($res['code']) && $res['code'] === 'order_already_exists')) {
    $res = pvc_cf('GET', '/orders/' . rawurlencode($orderId));
}

$sid = $res['payment_session_id'] ?? null;
if (!$sid) {
    pvc_log('create-order failed: ' . json_encode($res));
    pvc_json_out(['error' => 'Payment could not be started. Please try again.'], 502);
}

pvc_db()->prepare('UPDATE orders SET cf_order_id = ? WHERE order_id = ?')
    ->execute([(string)($res['cf_order_id'] ?? $res['order_id'] ?? $orderId), $orderId]);

pvc_json_out(['payment_session_id' => $sid, 'order_id' => $orderId, 'amount' => round($amount, 2)]);
