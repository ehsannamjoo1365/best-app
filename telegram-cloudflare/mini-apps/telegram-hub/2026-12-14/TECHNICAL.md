# Technical specification — QueueLens — پنل سبک بررسی اعلان‌های پیش از ارسال

## Architecture
مینی‌اپ وب مستقل از Worker فعلی؛ React/Vite فقط اگر ابزار موجود تأیید کند، در غیر این صورت HTML/CSS/JS سبک؛ API آینده پشت Worker با اعتبارسنجی Telegram initData و D1.

## Data model (proposed)
- `id`: opaque random identifier.
- `owner_id`: only if authenticated storage is introduced; never use Telegram profile data as a primary key without need.
- `payload`: product-specific structured fields; validate length, type and allowed values.
- `created_at`, `updated_at`: UTC timestamps.
- `deleted_at`: optional soft-delete only when retention policy requires it.

## API (future, not implemented)
- `GET /api/health`: non-sensitive readiness only.
- `POST /api/items`: validate input, enforce size limits and ownership.
- `GET /api/items`: return only caller-owned records.
- `DELETE /api/items/:id`: explicit deletion.

Do not create API endpoints until authentication, authorization, CSRF/CORS, rate limiting and data-retention decisions are implemented. For Telegram, validate initData server-side and never trust client-supplied user IDs.

## Security and accessibility
- HTTPS only; secrets in provider secret manager, never in Git.
- Minimize personal data; no contact scraping or reading Telegram chats.
- Keyboard navigation, visible focus, semantic labels, sufficient contrast and reduced-motion support.
- No analytics identifiers unless opt-in and necessary.
- Provide export and deletion paths; document retention.

## Test plan
- Unit tests for validation and deterministic business rules.
- UI tests for empty/error/success states and keyboard-only use.
- Security tests for ownership boundaries, forged initData, CSRF and oversized payloads before server launch.
- No production deployment in this concept stage.
