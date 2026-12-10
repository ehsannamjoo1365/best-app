# فنی — قرارِ گروه
این محصول مستقل است؛ هیچ قابلیت Telegram Hub را به خود نسبت نمی‌دهد. مسیر mini-apps در شاخه مبنا وجود نداشت.

## معماری و داده
Frontend مستقل Telegram Mini App + backend مستقل Worker/API. در فاز اول route جدیدی به Worker Hub اضافه نشود.
polls(id, creator_tg_hash, title, timezone, status, expires_at, created_at)
poll_options(id, poll_id, starts_at, ends_at, label)
votes(id, poll_id, option_id, voter_tg_hash, created_at) unique(poll_id, voter_tg_hash)
share_tokens(token_hash, poll_id, expires_at)
API: POST /api/polls؛ GET /api/polls/:shareToken؛ POST /api/polls/:shareToken/votes؛ POST /api/polls/:id/close؛ DELETE /api/polls/:id.

## امنیت و roadmap
HMAC validation و auth_date، token hash، rate limit، CSP، منع XSS، timezone validation، حداقل لاگ و کنترل مالکیت.
Wireframe → migration/API → duplicate vote/timezone tests → Telegram integration tests → private pilot. تا تعیین میزبانی و backend مستقل کد اجرایی اضافه نشده است.
