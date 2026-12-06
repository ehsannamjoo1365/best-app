# Affiliate Commerce Mini-App — 2026-12-06
## Concept
**مقایسه‌گر معیارهای انتخاب محصول**: یک راهنمای مقایسه آموزشی که کاربر معیارهایی مثل دوام، اندازه، سازگاری و گارانتی را خودش وارد می‌کند و محصولات نمونه را در جدول کنار هم می‌بیند. بدون موجودی واقعی، سفارش، checkout یا انتساب فروش.

## Audience / age
خریداران بزرگسال و مدیران کاتالوگ کوچک، ۱۸+.
## Market signal / competitors
Mastercard 2026 گزارش می‌کند 73% SMEها محتوا تولید می‌کنند؛ Constant Contact نیز گزارش کرده 49% مصرف‌کنندگان برای یافتن کسب‌وکار کوچک از شبکه‌های اجتماعی استفاده می‌کنند. منابع: https://www.mastercard.com/content/dam/mccom/shared/news-and-trends/stories/2026/creator-economy-research/Dreamonomics_Content-powered%20businesses_November%202026.pdf و https://www.constantcontact.com/news/2026-06-10-the-rise-of-the-smb-creator-how-small-businesses-are-leveraging-social-media-and-ai-to-capture-consumer-attention
رقبا: Google Sheets، جدول‌های مقایسه فروشگاه‌ها و پلتفرم‌های affiliate. مزیت: قالب مقایسه فارسی قابل تعبیه در کاتالوگ نمونه.
## UX
انتخاب دسته → تعیین معیارها → واردکردن ویژگی‌های نمونه → جدول مقایسه → کپی لینک/خروجی.
## MVP
فقط داده نمونه/ورودی دستی، برچسب «اطلاعات نمونه؛ قبل از خرید از فروشنده بررسی کنید»، ذخیره محلی و export.
## Monetization
قالب‌های حرفه‌ای یا نسخه white-label پیشنهادی 5–15 دلار یک‌باره؛ فقط پس از اثبات تقاضا. هیچ کمیسیون واقعی در نسخه فعلی.
## Architecture
Frontend فعلی HTML/CSS/JS و localStorage؛ بدون backend در MVP. اگر بعداً سرور افزوده شد، منبع داده، زمان به‌روزرسانی و مسئول صحت قیمت الزامی است.
## Data/API
بدون API؛ CompareSet {category, criteria[], items[], createdAt}. حذف داده محلی در دسترس کاربر.
## Risks/privacy
عدم جمع‌آوری داده خرید؛ افشای اینکه قیمت/کاتالوگ illustrative است؛ رعایت حقوق مصرف‌کننده و عدم نمایش رتبه‌بندی گمراه‌کننده.
## Success
تکمیل مقایسه، تعداد معیارهای استفاده‌شده، خروجی/اشتراک‌گذاری و بازگشت.
## Roadmap
قالب 3 دسته → آزمون فهم‌پذیری → accessibility → اعتبارسنجی willingness-to-pay.
## Status
ایده؛ هنوز کد پیاده‌سازی نشده.
