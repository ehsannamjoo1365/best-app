# مشخصات فنی و معماری — Bot Ops Checklist — چک‌لیست سلامت عملیات ربات

## معماری
مینی‌اپ مستقل زیر مسیر telegram-hub؛ Telegram Mini App WebApp SDK فقط برای هویت کاربر پس از اعتبارسنجی initData سمت Worker؛ UI ساده HTML/JS یا پشته موجود Worker؛ D1 فقط برای چک‌لیست‌های غیرحساس پس از احراز هویت. نسخه اول حتی می‌تواند local-only باشد. هیچ دسترسی به Secrets API.

## مدل داده
اگر همگام‌سازی فعال شد: ops_checklists(id, owner_id, bot_label, environment, created_at); ops_items(id, checklist_id, label, checked, checked_at); ops_notes(id, checklist_id, note, created_at). ممنوع: token/secret/payload خصوصی.

## API
GET /api/checklists; POST /api/checklists; PATCH /api/items/:id؛ تمام مسیرها با اعتبارسنجی Telegram initData و مالکیت رکورد. در MVP local-only API غیرفعال است.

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
