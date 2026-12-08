# مشخصات فنی و معماری — Brand Voice Review Desk — میز بازبینی لحن برند

## معماری
ماژول مستقل PHP 8.x/MySQL فقط اگر الگوی موجود پروژه تأیید شود؛ فاز صفر می‌تواند frontend-only باشد. AI API اختیاری و خاموش به‌صورت پیش‌فرض؛ هرگز کلید در client.

## مدل داده
brand_profiles(id, owner_id, name, voice_rules_json, created_at); review_items(id, profile_id, channel, draft_text, status, created_at); review_checks(id, review_item_id, check_key, passed, note).

## API
در فاز backend: POST /api/brand-profiles؛ POST /api/reviews؛ PATCH /api/reviews/:id؛ GET /api/reviews. نیازمند auth، CSRF، prepared statements و authorization.

## امنیت و حریم خصوصی
- اصل کمینه‌سازی داده؛ جمع‌آوری فقط داده لازم برای عملکرد.
- اعتبارسنجی ورودی در مرز سرور؛ encoding خروجی و کنترل مجوز در هر درخواست.
- HTTPS در استقرار، مدیریت امن نشست، محدودیت نرخ و ثبت رویداد بدون داده حساس.
- قابلیت حذف داده و export؛ retention policy روشن.
- رابط راست‌چین، پیمایش صفحه‌کلید، labelهای قابل‌خواندن، کنتراست مناسب و پیام خطای قابل‌فهم.

## نقشه اجرای فنی
- فاز ۰: prototype بدون پرداخت و بدون داده واقعی.
- فاز ۱: تست واحد منطق و تست UX با داده ساختگی.
- فاز ۲: بررسی امنیت، تست مجوزها، تست موبایل و accessibility.
- فاز ۳: فقط پس از تأیید مالک، استقرار staging؛ production خارج از این بسته است.

## تست‌های پذیرش
- هیچ secret در سورس، localStorage یا log ذخیره نشود.
- کاربر نتواند رکورد کاربر دیگر را بخواند/ویرایش کند.
- ورودی نامعتبر و متن بسیار طولانی کنترل شود.
- مسیر حذف/export داده کار کند.
- صفحه در عرض موبایل و صفحه‌کلید قابل استفاده باشد.
