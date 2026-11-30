<?php
declare(strict_types=1);

/*
 * Configure these values in the hosting environment when possible.
 * Never commit real database credentials to Git.
 */
function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;

    $host = getenv('SAH_DB_HOST') ?: '';
    $name = getenv('SAH_DB_NAME') ?: '';
    $user = getenv('SAH_DB_USER') ?: '';
    $pass = getenv('SAH_DB_PASS') ?: '';

    // Temporary fallback for shared hosts: replace placeholders on the server only.
    if ($host === '') $host = 'REPLACE_WITH_DATABASE_HOST';
    if ($name === '') $name = 'REPLACE_WITH_DATABASE_NAME';
    if ($user === '') $user = 'REPLACE_WITH_DATABASE_USER';
    if ($pass === '') $pass = 'REPLACE_WITH_DATABASE_PASSWORD';

    if (str_contains($host, 'REPLACE_WITH') || str_contains($name, 'REPLACE_WITH') ||
        str_contains($user, 'REPLACE_WITH') || str_contains($pass, 'REPLACE_WITH')) {
        throw new RuntimeException('تنظیمات اتصال دیتابیس روی سرور تکمیل نشده است.');
    }

    $dsn = 'mysql:host=' . $host . ';dbname=' . $name . ';charset=utf8mb4';
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}
