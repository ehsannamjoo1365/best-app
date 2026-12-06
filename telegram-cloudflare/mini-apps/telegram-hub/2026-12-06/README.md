# Telegram Hub Mini-App Idea — 2026-12-06
## Concept
**گزارش‌یار عملیات گروه**: یک پنل سبک درون تلگرام برای مرور خلاصه وضعیت مقصدهای ثبت‌شده، اجرای دستی اعلان تأییدشده و مشاهده تاریخچه ارسال‌ها؛ فقط پس از احراز هویت مالک و با تکیه بر APIهای موجود Hub. این ابزار، خودکارسازی ناخواسته یا ارسال انبوه به افراد ناشناس ندارد.

## Problem, audience, age
مدیران کانال‌ها و گروه‌های کوچک و متوسط (۱۸+، مدیر/مالک). مسئله: پراکندگی کنترل مقصدها و دشواری بررسی قبل از ارسال.
## Market evidence and competitors
گزارش 2026 Heartbeat می‌گوید 66% از سازندگان جامعه به‌تنهایی مدیریت می‌کنند و 74% خواهان ابزارهای کمترند؛ این یک سیگنال نیاز عملیاتی است، نه اثبات تمایل به خرید. منبع: https://images.g2crowd.com/uploads/attachment/file/1973492/Heartbeat-2026-Creator-Economy-Report.pdf
رقبا/جایگزین‌ها: داشبوردهای عمومی مدیریت شبکه اجتماعی و خود Telegram Bot commands؛ مزیت پیشنهادی، تمرکز محدود بر تأیید مقصد/اعلان در همین Hub است. قبل از ساخت باید قیمت و UX رقبا با تحقیق مستقیم اعتبارسنجی شود.
## Value proposition
«قبل از ارسال، مقصد و متن را ببین و تأیید کن.» بدون ادعای تحلیل زنده یا مدیریت کامل گروه.
## UX flow
Telegram launch → مالک‌سنجی سمت سرور → فهرست مقصدهای مجاز → پیش‌نمایش متن/مقصد → تأیید صریح → رسید نتیجه و خطا.
## MVP
فقط read-only destinations + preview + confirm-send برای مالک؛ idempotency key، rate limit، audit log، محدودیت طول پیام و منع ارسال به مقصد ثبت‌نشده. هیچ توکن در کلاینت.
## Monetization
آزمایش رایگان محدود؛ سپس اشتراک پیشنهادی 3–7 دلار/ماه برای چند مدیر/گزارش نگهداری‌شده، فقط پس از بررسی هزینه Workers/D1 و توان پرداخت بازار هدف. درآمد تضمین نیست.
## Technical architecture
Telegram Mini App frontend مستقل؛ backend روی همان Worker موجود، با endpointهای تازه و مجزا، اعتبارسنجی initData در سرور، RBAC مالک، D1. هرگز منطق Mini App را با ربات‌های مستقل یکسان فرض نکن. قبل از پیاده‌سازی، source و schema موجود را بازبینی کن.
## Data/API sketch
Tables: hub_app_sessions(user_id, issued_at, expires_at); hub_audit(id, actor_id, action, destination_id, created_at, result_code). API: GET /miniapp/destinations; POST /miniapp/preview; POST /miniapp/send (idempotency_key). عدم ذخیره initData خام؛ session کوتاه‌عمر.
## Privacy, security, accessibility
حداقل‌سازی داده، TLS، اعتبارسنجی امضای Telegram initData سمت سرور، CSP، محدودیت نرخ، ثبت حداقلی رخداد، کنتراست و پشتیبانی صفحه‌کلید؛ عدم نمایش token.
## Cost, legal and risks
هزینه توسعه پایین تا متوسط؛ هزینه عملیاتی وابسته به مصرف رایگان Workers/D1 و محدودیت‌هاست. ریسک اصلی سوءاستفاده ارسال، جعل درخواست و افزایش مصرف؛ fail-closed و تأیید دستی لازم است. فقط مدیران ۱۸+.
## Success metrics
نرخ تکمیل preview→confirm، خطای ارسال، درخواست تکراری مسدودشده، زمان انجام کار، هزینه به‌ازای ۱۰۰۰ عملیات.
## Roadmap
1) تست امنیت initData و مالک‌سنجی؛ 2) API فقط خواندنی؛ 3) preview و idempotency؛ 4) تست با حساب/گروه آزمایشی؛ 5) ارزیابی هزینه و پرداخت؛ بدون deploy خودکار.
## Status
ایده و مشخصات اولیه؛ هنوز کد یا قابلیت Mini App پیاده‌سازی نشده است.
