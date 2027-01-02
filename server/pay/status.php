<?php
// GET /pay/status.php?id=PVC...
// Returns: {status: paid|pending|failed|unknown, amount}
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

$orderId = (string)($_GET['id'] ?? '');
if (!preg_match('/^PVC[0-9]{8,14}$/', $orderId)) pvc_json_out(['error' => 'Invalid order id'], 422);

$row = pvc_db()->prepare('SELECT status, amount FROM orders WHERE order_id = ?');
$row->execute([$orderId]);
$o = $row->fetch(PDO::FETCH_ASSOC);
if (!$o) pvc_json_out(['status' => 'unknown']);

if ($o['status'] === 'paid') pvc_json_out(['status' => 'paid', 'amount' => (float)$o['amount']]);

// Not yet marked paid locally — ask Cashfree directly (covers the gap before
// the webhook lands, right after the customer returns from checkout).
$res = pvc_cf('GET', '/orders/' . rawurlencode($orderId));
$cfStatus = strtoupper((string)($res['order_status'] ?? ''));

if ($cfStatus === 'PAID') {
    $pay = pvc_cf('GET', '/orders/' . rawurlencode($orderId) . '/payments');
    $cfPid = $method = $utr = null;
    if (is_array($pay)) {
        foreach ($pay as $p) {
            if (is_array($p) && strtoupper((string)($p['payment_status'] ?? '')) === 'SUCCESS') {
                $cfPid = (string)($p['cf_payment_id'] ?? '');
                $method = is_array($p['payment_method'] ?? null) ? (string)array_key_first($p['payment_method']) : null;
                $utr = (string)($p['bank_reference'] ?? '');
                break;
            }
        }
    }
    pvc_mark_paid($orderId, $cfPid, $method, $utr);
    pvc_json_out(['status' => 'paid', 'amount' => (float)$o['amount']]);
}

$map = ['ACTIVE' => 'pending', 'EXPIRED' => 'failed', 'TERMINATED' => 'failed', 'TERMINATION_REQUESTED' => 'failed'];
pvc_json_out(['status' => $map[$cfStatus] ?? 'pending', 'amount' => (float)$o['amount']]);
