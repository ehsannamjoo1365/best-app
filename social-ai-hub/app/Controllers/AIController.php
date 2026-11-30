<?php
declare(strict_types=1);
require_once __DIR__ . '/../Services/AIService.php';

function ask_ai(): never
{
    require_login();
    verify_csrf();
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, private');

    $question = trim((string)($_POST['message'] ?? ''));
    if ($question === '' || mb_strlen($question) > 4000) {
        http_response_code(422);
        echo json_encode(['error'=>'متن پیام خالی یا بیش از حد طولانی است.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $user = current_user();
        $historyQuery = db()->prepare('SELECT role,content FROM ai_messages WHERE workspace_id=? AND user_id=? ORDER BY id DESC LIMIT 10');
        $historyQuery->execute([$user['workspace_id'], $user['id']]);
        $history = array_reverse($historyQuery->fetchAll());
        $answer = ai_reply($question, $history);

        $save = db()->prepare('INSERT INTO ai_messages(workspace_id,user_id,role,content) VALUES(?,?,?,?)');
        $save->execute([$user['workspace_id'], $user['id'], 'user', $question]);
        $save->execute([$user['workspace_id'], $user['id'], 'assistant', $answer]);

        echo json_encode(['answer'=>$answer], JSON_UNESCAPED_UNICODE);
    } catch (Throwable $ex) {
        error_log('Social AI Hub AI error: ' . $ex->getMessage());
        http_response_code(503);
        echo json_encode(['error'=>'دستیار در دسترس نیست؛ تنظیمات سرویس و دیتابیس را بررسی کنید.'], JSON_UNESCAPED_UNICODE);
    }
    exit;
}
