# معماری فنی — Telegram Hub — Queue & Destination Inspector

## اصول
- ابتدا frontend-only و بدون وابستگی پولی؛ هیچ سرویس خارجی یا API پولی در MVP اولیه.
- عدم تغییر کد محصول اصلی در این مرحله؛ این طرح مستقل و تاریخ‌دار است.
- اعتبارسنجی سمت سرور برای هر endpoint آینده؛ TLS، CSRF protection، rate limiting، least privilege و audit log.
- داده شخصی حداقلی؛ حذف/خروجی داده و retention policy پیش از انتشار تعریف شود.

## پشته پیشنهادی منطبق با مخزن
UI JavaScript سبک. برای Hub فقط API جدید روی Cloudflare Worker + D1 پس از بررسی schema و اضافه‌کردن endpoint مجزا؛ برای Mini App محصول جدا با frontend Telegram WebApp و backend اختصاصی/مسیر مجزا. هیچ endpoint موجودی فرض نشده است.

## مرزهای اعتماد
- برای Telegram Mini App: اعتبارسنجی server-side داده initData طبق مستند رسمی Telegram؛ هرگز به user id ارسالی کلاینت اعتماد نکن.
- برای Telegram Hub: bot_id در تمام queryها scope شود؛ هیچ token در پاسخ API یا log چاپ نشود.
- برای صفحات عمومی: CSP، escaping خروجی، ورودی محدود، و عدم ذخیره متن حساس.

## معماری اجزا
1. Presentation: responsive RTL, keyboard accessible.
2. Domain: pure validation/rules module; deterministic and testable.
3. Persistence: local-only در prototype؛ DB فقط بعد از تصمیم محصول/امنیت.
4. Integration: disabled by default؛ هر اتصال با feature flag و تست قراردادی.

## تصمیم‌های باز
- تایید نیاز واقعی کاربران و قیمت‌پذیری
- تعریف دقیق نقش‌ها و مدل تهدید
- انتخاب سیاست نگهداری/حذف داده
- مشخص‌کردن مالکیت و مجوز داده‌های واردشده
