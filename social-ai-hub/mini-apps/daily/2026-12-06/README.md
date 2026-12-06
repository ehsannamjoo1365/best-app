# Social AI Hub Mini-App — 2026-12-06
## Concept
**تقویم محتوای مناسبتی محلی**: سازنده تقویم هفتگی برای مناسبت‌های انتخاب‌شده توسط کاربر، با فیلد هدف، مخاطب و ایده پست؛ در MVP صرفاً قالب/تقویم دستی و بدون ادعای AI پاسخ‌گو، اتصال شبکه یا انتشار خودکار.

## Audience / age
کسب‌وکارهای کوچک، ادمین‌های صفحات و تولیدکنندگان محتوا، ۱۸+.
## Market evidence / competitors
Mastercard 2026: 73% کسب‌وکارهای کوچک محتوا تولید می‌کنند؛ 40% آن را فراتر از بازاریابی و در خدمت رشد می‌دانند. منبع: https://www.mastercard.com/content/dam/mccom/shared/news-and-trends/stories/2026/creator-economy-research/Dreamonomics_Content-powered%20businesses_November%202026.pdf
رقبا: تقویم‌های محتوایی عمومی، Buffer، Later و قالب‌های spreadsheet؛ مزیت باید در مناسبت‌های فارسی/منطقه‌ای و جریان PHP/MySQL موجود باشد.
## UX
انتخاب ماه/مناسبت → انتخاب صنعت → تولید دستی کارت‌های ایده از بانک محلی → برنامه‌ریزی در تقویم → خروجی CSV/متن.
## MVP
بانک ایستای مناسبت‌ها با منبع و تاریخ بازبینی، دسته‌بندی صنعت، یادداشت و export؛ AI API فقط در صورت وجود اعتبار/کلید معتبر و فعال‌سازی صریح، نه به‌عنوان قابلیت قطعی.
## Monetization
رایگان برای تقویم پایه؛ بسته سالانه صنایع/مناسبت‌های حرفه‌ای پیشنهادی 5–12 دلار. اشتراک/پرداخت در README فعلی پیاده‌سازی نشده.
## Architecture
PHP 8.x + MySQL؛ صفحات server-rendered و PWA فعلی. جدول مناسبت‌ها و ایده‌ها؛ prepared statements؛ CSRF و کنترل دسترسی مطابق ساختار فعلی. قبل از افزودن migration، schema واقعی را بررسی کن.
## Data/API
Tables: content_calendar(id,user_id,week_start); calendar_items(id,calendar_id,event_id,idea,goal,status); event_catalog(id,title,event_date,locale,source_url,reviewed_at). Endpoints در MVP می‌توانند POST/GET PHP داخلی باشند؛ JSON API مستقل لازم نیست.
## Privacy/security/accessibility
حداقل داده حساب؛ CSRF، escaping خروجی، محدودیت نرخ ورود؛ حذف/خروجی داده؛ RTL، کنتراست، label فرم‌ها. عدم ثبت رمز یا کلید API.
## Cost/risks
هزینه توسعه پایین تا متوسط؛ هزینه MySQL/هاست موجود باید بررسی شود. ریسک تقویم نادرست/حق نشر؛ منابع و تاریخ بازبینی هر مناسبت ثبت شود.
## Metrics
ایده‌های ذخیره‌شده، خروجی هفتگی، بازگشت 30روزه، خطای تاریخ/مناسبت.
## Roadmap
اعتبارسنجی فهرست مناسبت‌ها → schema migration → UI → تست امنیت و دسترس‌پذیری → beta محدود.
## Status
ایده پیشنهادی؛ هنوز پیاده‌سازی نشده.
