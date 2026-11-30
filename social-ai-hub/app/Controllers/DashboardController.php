<?php
declare(strict_types=1);

$user = current_user();
$posts = 0;
$accounts = 0;
$statsAvailable = true;

try {
    $pdo = db();
    $postCount = $pdo->prepare('SELECT COUNT(*) FROM posts WHERE workspace_id=?');
    $postCount->execute([$user['workspace_id']]);
    $posts = (int)$postCount->fetchColumn();

    $accountCount = $pdo->prepare('SELECT COUNT(*) FROM social_accounts WHERE workspace_id=?');
    $accountCount->execute([$user['workspace_id']]);
    $accounts = (int)$accountCount->fetchColumn();
} catch (Throwable $ex) {
    $statsAvailable = false;
    error_log('Social AI Hub dashboard error: ' . $ex->getMessage());
}

require __DIR__ . '/../Views/dashboard.php';
