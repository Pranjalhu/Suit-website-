<?php
// Premium VIP Collections — Cashfree backend config.
// Secrets live OUTSIDE the web repo so a website redeploy never touches them.
// Edit /var/www/pvc/.env on the server (chmod 600, owner www-data).

declare(strict_types=1);

if (!defined('PVC_ENV_FILE'))   define('PVC_ENV_FILE', '/var/www/pvc/.env');
if (!defined('PVC_DB_FILE'))    define('PVC_DB_FILE', '/var/www/pvc/orders.db');
if (!defined('PVC_PRICES'))     define('PVC_PRICES', __DIR__ . '/prices.json');
if (!defined('PVC_RETURN_URL')) define('PVC_RETURN_URL', 'https://premiumvipcollections.com/order-success/?id={order_id}');

function pvc_env(string $key, string $default = ''): string {
    static $env = null;
    if ($env === null) {
        $env = [];
        if (is_file(PVC_ENV_FILE)) {
            foreach (file(PVC_ENV_FILE, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
                $line = trim($line);
                if ($line === '' || $line[0] === '#' || !str_contains($line, '=')) continue;
                [$k, $v] = explode('=', $line, 2);
                $env[trim($k)] = trim($v);
            }
        }
    }
    return $env[$key] ?? $default;
}

function pvc_cf_base(): string {
    return strtolower(pvc_env('CASHFREE_ENV', 'production')) === 'sandbox'
        ? 'https://sandbox.cashfree.com/pg'
        : 'https://api.cashfree.com/pg';
}

function pvc_json_out(array $data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function pvc_log(string $msg): void {
    @error_log('[pvc-pay] ' . $msg);
}
