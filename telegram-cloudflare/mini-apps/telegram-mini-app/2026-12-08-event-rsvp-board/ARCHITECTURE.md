# مشخصات فنی و معماری — Event RSVP Board — تابلو ثبت حضور رویداد

## معماری
Telegram Mini App frontend با WebApp SDK؛ backend در Worker جدا از مسیرهای bot management، اعتبارسنجی initData سمت سرور، D1 برای رویداد و RSVP؛ عدم اشتراک جدول‌های Hub در نسخه اول.

## مدل داده
events(id, creator_id, title, starts_at, location_text, capacity, status, created_at); rsvps(id, event_id, telegram_user_id, response, created_at, updated_at). Unique(event_id, telegram_user_id).

## API
POST /api/events؛ GET /api/events/:id؛ PUT /api/events/:id/rsvp؛ POST /api/events/:id/close. بررسی مالکیت برگزارکننده و محدودیت ظرفیت در تراکنش.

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
