<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

function pvc_db(): PDO {
    static $db = null;
    if ($db === null) {
        $db = new PDO('sqlite:' . PVC_DB_FILE);
        $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $db->exec('PRAGMA journal_mode=WAL');
        $db->exec("CREATE TABLE IF NOT EXISTS orders (
            order_id TEXT PRIMARY KEY,
            amount REAL NOT NULL,
            status TEXT NOT NULL DEFAULT 'pending',
            customer TEXT,
            cf_order_id TEXT,
            cf_payment_id TEXT,
            payment_method TEXT,
            utr TEXT,
            created_at TEXT DEFAULT (datetime('now')),
            paid_at TEXT
        )");
    }
    return $db;
}

// Recompute the cart total on the server from the committed price list, so a
// tampered client amount can never be charged. Returns rupees (float) or null.
function pvc_amount_for(array $items): ?float {
    $cfg = json_decode((string)@file_get_contents(PVC_PRICES), true);
    if (!is_array($cfg) || empty($cfg['prices'])) return null;
    $prices = $cfg['prices'];
    $sub = 0;
    foreach ($items as $it) {
        $id = (string)($it['id'] ?? '');
        $qty = (int)($it['qty'] ?? 0);
        if (!isset($prices[$id]) || $qty < 1 || $qty > 20) return null;
        $sub += (int)$prices[$id] * $qty;
    }
    if ($sub <= 0) return null;
    $ship = $sub >= (int)$cfg['freeShipAbove'] ? 0 : (int)$cfg['shipFee'];
    return (float)($sub + $ship);
}

// HTTP to Cashfree. A test seam ($GLOBALS['__CF_HTTP']) lets the suite run
// without network or live keys; production always uses curl.
function pvc_cf(string $method, string $path, ?array $body = null): array {
    $url = pvc_cf_base() . $path;
    $headers = [
        'x-api-version: 2023-08-01',
        'x-client-id: ' . pvc_env('CASHFREE_APP_ID'),
        'x-client-secret: ' . pvc_env('CASHFREE_SECRET'),
        'Content-Type: application/json',
    ];
    if (isset($GLOBALS['__CF_HTTP']) && is_callable($GLOBALS['__CF_HTTP'])) {
        return ($GLOBALS['__CF_HTTP'])($method, $url, $headers, $body);
    }
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_CONNECTTIMEOUT => 6,
        CURLOPT_TIMEOUT => 15,
    ]);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
    $raw = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    if ($raw === false) return ['_http' => 0, '_error' => $err];
    $data = json_decode((string)$raw, true);
    return is_array($data) ? ($data + ['_http' => $code]) : ['_http' => $code, '_raw' => $raw];
}

// Verify a Cashfree webhook: signature = base64(HMAC-SHA256(timestamp + rawBody, secret)).
function pvc_verify_webhook(string $rawBody, string $timestamp, string $signature): bool {
    $secret = pvc_env('CASHFREE_SECRET');
    if ($secret === '' || $signature === '' || $timestamp === '') return false;
    $expected = base64_encode(hash_hmac('sha256', $timestamp . $rawBody, $secret, true));
    return hash_equals($expected, $signature);
}

function pvc_mark_paid(string $orderId, ?string $cfPaymentId = null, ?string $method = null, ?string $utr = null): void {
    $row = pvc_db()->prepare('SELECT status FROM orders WHERE order_id = ?');
    $row->execute([$orderId]);
    $cur = $row->fetchColumn();
    if ($cur === false) return;
    if ($cur === 'paid') return;
    $up = pvc_db()->prepare("UPDATE orders SET status = 'paid', cf_payment_id = COALESCE(?, cf_payment_id),
        payment_method = COALESCE(?, payment_method), utr = COALESCE(?, utr), paid_at = datetime('now') WHERE order_id = ?");
    $up->execute([$cfPaymentId, $method, $utr, $orderId]);
    pvc_log("order paid: $orderId");
    pvc_owner_alert($orderId);
}

// Optional: ping the owner on Telegram when an order is paid (only if env set).
function pvc_owner_alert(string $orderId): void {
    $token = pvc_env('TG_BOT_TOKEN');
    $chat  = pvc_env('TG_OWNER_ID');
    if ($token === '' || $chat === '') return;
    $row = pvc_db()->prepare('SELECT amount, customer FROM orders WHERE order_id = ?');
    $row->execute([$orderId]);
    $o = $row->fetch(PDO::FETCH_ASSOC) ?: ['amount' => 0, 'customer' => '{}'];
    $c = json_decode((string)$o['customer'], true) ?: [];
    $text = "\xF0\x9F\x9B\x8D New paid order\nOrder: $orderId\nAmount: Rs " . number_format((float)$o['amount'], 2)
        . "\nName: " . ($c['name'] ?? '-') . "\nMobile: " . ($c['mobile'] ?? '-');
    $ch = curl_init("https://api.telegram.org/bot$token/sendMessage");
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8,
        CURLOPT_POSTFIELDS => ['chat_id' => $chat, 'text' => $text]]);
    @curl_exec($ch);
    curl_close($ch);
}
