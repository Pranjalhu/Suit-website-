<?php
// POST /pay/webhook.php — Cashfree payment webhook.
// Verifies the signature, then marks the order paid. Always 200 on accepted.
declare(strict_types=1);
require_once __DIR__ . '/lib.php';

$raw = (string)file_get_contents('php://input');
$sig = $_SERVER['HTTP_X_WEBHOOK_SIGNATURE'] ?? '';
$ts  = $_SERVER['HTTP_X_WEBHOOK_TIMESTAMP'] ?? '';

if (!pvc_verify_webhook($raw, $ts, $sig)) {
    pvc_log('webhook signature rejected');
    pvc_json_out(['error' => 'invalid signature'], 401);
}

$body = json_decode($raw, true);
$type = (string)($body['type'] ?? '');
$data = $body['data'] ?? [];
$order = is_array($data['order'] ?? null) ? $data['order'] : [];
$payment = is_array($data['payment'] ?? null) ? $data['payment'] : [];
$orderId = (string)($order['order_id'] ?? '');

if ($orderId === '') pvc_json_out(['ok' => true]); // nothing to do

if ($type === 'PAYMENT_SUCCESS_WEBHOOK' || strtoupper((string)($payment['payment_status'] ?? '')) === 'SUCCESS') {
    $method = is_array($payment['payment_method'] ?? null) ? (string)array_key_first($payment['payment_method']) : null;
    pvc_mark_paid(
        $orderId,
        (string)($payment['cf_payment_id'] ?? ''),
        $method,
        (string)($payment['bank_reference'] ?? '')
    );
}

pvc_json_out(['ok' => true]);
