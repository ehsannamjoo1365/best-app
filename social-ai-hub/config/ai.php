<?php
declare(strict_types=1);

/* Set provider credentials as server environment variables; never commit API keys. */
const AI_DEFAULT_API_URL = 'https://api.openai.com/v1/chat/completions';
const AI_DEFAULT_MODEL = 'gpt-4.1-mini';

function ai_config(): array
{
    return [
        'url' => getenv('SAH_AI_API_URL') ?: AI_DEFAULT_API_URL,
        'key' => getenv('SAH_AI_API_KEY') ?: '',
        'model' => getenv('SAH_AI_MODEL') ?: AI_DEFAULT_MODEL,
    ];
}
