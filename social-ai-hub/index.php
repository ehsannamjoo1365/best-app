<?php
declare(strict_types=1);

require __DIR__ . '/app/bootstrap.php';

$action = is_string($_GET['action'] ?? null) ? $_GET['action'] : 'dashboard';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'POST') {
    switch ($action) {
        case 'register':
            require __DIR__ . '/app/Controllers/AuthController.php';
            register_user();
        case 'login':
            require __DIR__ . '/app/Controllers/AuthController.php';
            login_user();
        case 'logout':
            require __DIR__ . '/app/Controllers/AuthController.php';
            logout_user();
        case 'ask-ai':
            require __DIR__ . '/app/Controllers/AIController.php';
            ask_ai();
        default:
            http_response_code(404);
            exit('مسیر درخواست پیدا نشد.');
    }
}

if ($method !== 'GET') {
    header('Allow: GET, POST');
    http_response_code(405);
    exit('روش درخواست پشتیبانی نمی‌شود.');
}

if ($action === 'register' || $action === 'login') {
    require __DIR__ . '/app/Views/' . $action . '.php';
    exit;
}

require_login();
require __DIR__ . '/app/Controllers/DashboardController.php';
