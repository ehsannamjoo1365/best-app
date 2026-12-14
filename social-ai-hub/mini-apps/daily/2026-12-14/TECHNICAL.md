# Technical notes — BrandVoice Cards

وضعیت: پیشنهاد معماری، نه پیاده‌سازی. ابتدا نسخه بدون backend و local-first؛ وابستگی جدید فقط پس از بررسی lockfile و ابزارهای پروژه. اگر API افزوده شد: احراز هویت سمت سرور، مجوز مالکیت، CSRF/CORS محدود، rate limit، اعتبارسنجی schema و حذف داده. برای Telegram Mini App، initData فقط سمت سرور اعتبارسنجی شود. مدل داده پیشنهادی: شناسه تصادفی، owner_id فقط در صورت نیاز، payload محدود و timestamps UTC. آزمون‌ها: validation، حالت خالی/خطا، keyboard-only و کنترل دسترسی. هیچ deploy یا اتصال حساب خارجی انجام نمی‌شود.
