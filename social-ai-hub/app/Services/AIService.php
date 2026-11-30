<?php
declare(strict_types=1);
require_once __DIR__ . '/../../config/ai.php';

function ai_reply(string $question, array $history = []): string
{
    $config = ai_config();
    if ($config['key'] === '') {
        throw new RuntimeException('کلید سرویس هوش مصنوعی روی سرور تنظیم نشده است.');
    }
    if (!function_exists('curl_init')) {
        throw new RuntimeException('افزونه cURL روی PHP فعال نیست.');
    }

    $messages = [[
        'role'=>'system',
        'content'=>'You are Social AI Hub assistant. Help with ethical social media management, content planning, analytics and product operation. Never claim to have performed an action unless a connected tool actually did it. Reply in Persian when the user writes Persian.'
    ]];

    foreach (array_slice($history, -10) as $item) {
        if (isset($item['role'], $item['content']) && in_array($item['role'], ['user','assistant'], true)) {
            $messages[] = ['role'=>$item['role'], 'content'=>mb_substr((string)$item['content'], 0, 4000)];
        }
    }
    $messages[] = ['role'=>'user', 'content'=>mb_substr($question, 0, 4000)];

    $payload = json_encode([
        'model'=>$config['model'], 'messages'=>$messages, 'temperature'=>0.5
    ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

    $ch = curl_init($config['url']);
    curl_setopt_array($ch, [
        CURLOPT_POST=>true, CURLOPT_RETURNTRANSFER=>true,
        CURLOPT_CONNECTTIMEOUT=>10, CURLOPT_TIMEOUT=>45,
        CURLOPT_HTTPHEADER=>['Content-Type: application/json', 'Authorization: Bearer ' . $config['key']],
        CURLOPT_POSTFIELDS=>$payload
    ]);
    $body = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if (!is_string($body)) throw new RuntimeException('ارتباط با سرویس هوش مصنوعی برقرار نشد.');
    $data = json_decode($body, true);
    if ($status < 200 || $status >= 300) {
        error_log('AI provider HTTP ' . $status . ': ' . substr($body, 0, 500));
        throw new RuntimeException('پاسخ موفقی از سرویس هوش مصنوعی دریافت نشد.');
    }

    $answer = $data['choices'][0]['message']['content'] ?? null;
    if (!is_string($answer) || trim($answer) === '') {
        throw new RuntimeException('پاسخ قابل‌خواندن از سرویس دریافت نشد.');
    }
    return $answer;
}
