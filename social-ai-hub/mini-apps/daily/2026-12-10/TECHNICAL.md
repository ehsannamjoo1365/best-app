# فنی — تقویم مناسبت محلی
میزبان Social AI Hub: PHP 8.x، MySQL و PWA-oriented RTL روی هاست اشتراکی. OAuth و انتشار اجتماعی پیاده‌سازی نشده‌اند؛ AI به کلید سرور وابسته است.

## معماری و schema
PHP routes + MySQL + JS calendar. جدول‌ها:
content_calendars(id, region_code, industry, version, published_at)
calendar_events(id, calendar_id, event_date, title, source_url, verified_at, region_code)
business_profiles(id, user_id, display_name, industry, region_code)
content_briefs(id, user_id, event_id, objective, audience, offer_text, tone, draft_text, created_at, updated_at)
ایندکس region/date و user/updated_at.

## API
GET /api/calendar?month=&region=&industry=
POST /api/briefs
GET /api/briefs/:id
PATCH /api/briefs/:id
DELETE /api/briefs/:id
همه با session auth، CSRF، authorization و prepared statements.

## امنیت و roadmap
CSRF، secure cookies، password hashing، output escaping، rate limits، logs بدون prompt خصوصی، حذف حساب و کلید AI فقط در env سرور.
ابتدا schema/auth موجود بررسی شود؛ سپس dataset رسمی، CRUD brief، template، تست RTL/accessibility/security و pilot staging. بدون بررسی schema فعلی کد اجرایی اضافه نشده است.
