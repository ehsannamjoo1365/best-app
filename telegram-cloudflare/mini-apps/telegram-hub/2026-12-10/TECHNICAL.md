# فنی — درخواست‌یار تیمی
پایه مخزن: Worker + D1، چهار webhook bot مستقل و تست Worker. این ایده قابلیت موجود نیست و نباید به‌عنوان feature فعال تبلیغ شود. پوشه mini-apps در شاخه مبنا موجود نبود.

## معماری
Telegram Mini App frontend روی HTTPS → Worker API جدا از مسیرهای webhook فعلی → اعتبارسنجی HMAC و auth_date برای initData با توکن همان bot از secret binding → D1. هیچ secret به client نرسد.

## مدل داده
tenants(id, owner_tg_id, created_at)
tenant_members(tenant_id, tg_user_id, role)
requests(id, tenant_id, requester_tg_id, title, body, category, status, created_at, expires_at)
request_events(id, request_id, actor_tg_id, from_status, to_status, created_at)
Unique membership و indexهای tenant/status/created_at ضروری‌اند.

## API
POST /miniapp/api/requests؛ GET /miniapp/api/requests?cursor؛ GET /miniapp/api/requests/:id؛ PATCH /miniapp/api/requests/:id/status. هویت فقط از initData معتبر استخراج شود؛ tenant_id از عضویت سمت سرور.

## امنیت و نقشه راه
Replay protection، rate limit، schema validation، idempotency، CSP، audit log بدون متن درخواست، cross-tenant tests، forged initData tests، XSS و SQL injection tests.
1) بازبینی worker.js/schema/package scripts؛ 2) migration جدا؛ 3) API و تست؛ 4) UI و تست Telegram; 5) pilot خصوصی.
کد اجرایی افزوده نشده؛ بدون تست auth و بررسی مسیرهای موجود، افزودن API ریسک تداخل با webhookهای فعلی دارد.
