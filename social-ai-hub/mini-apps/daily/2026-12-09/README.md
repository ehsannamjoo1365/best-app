# Mini-app concept: لحن‌نامه برند — Brand Voice Sheet
تاریخ: 2026-12-09 | وضعیت: طرح؛ هنوز پیاده‌سازی یا اتصال AI انجام نشده.

## مسئله، مخاطب و سن
کسب‌وکار کوچک و مدیر محتوا (۱۸+) می‌خواهد لحن ثابت داشته باشد. ابزار یک راهنمای لحن قابل ویرایش می‌سازد؛ MVP بر پایه انتخاب‌های کاربر و الگوهای ثابت است، نه AI.

## شواهد بازار و رقبا
Mastercard در پژوهش ۱۹ نوامبر ۲۰۲۶ می‌گوید نزدیک سه‌چهارم SMBهای بررسی‌شده برای کسب‌وکار محتوا تولید می‌کنند و ۴۰٪ content-powered هستند: https://www.mastercard.com/global/en/news-and-trends/stories/2026/creator-economy-small-business-financial-tools.html
EMARKETER در گزارش ۲۰۲۶ رشد درآمد سازندگان و رقابت بیشتر را بررسی می‌کند: https://www.emarketer.com/content/creator-economy-2026/
رقبا: Jasper brand voice، راهنمای برند Notion و ابزارهای مدیریت محتوا. تمایز: خروجی فارسی/RTL ساختاریافته و سبک‌وزن. willingness-to-pay باید مصاحبه شود.

## UX
فرم هویت برند؛ انتخاب صفات لحن و do/don't؛ ساخت برگه لحن؛ ویرایش و پیش‌نمایش؛ کپی متن. Export PDF در فاز بعد.

## MVP
فرم ویرایش‌پذیر؛ تولید template-based voice sheet؛ یک brand sheet رایگان؛ هیچ وعده AI یا اتصال شبکه اجتماعی.

## درآمد
رایگان برای یک برگه؛ پلن تیمی فرضی ۵ تا ۱۲ دلار در ماه برای چند برند و تاریخچه نسخه، فقط پس از افزودن دسترسی امن و backend. پرداخت فعلاً وجود ندارد.

## معماری
پشته پروژه PHP 8.x + MySQL + PWA/RTL است. نسخه اول در همین ساختار، template engine قطعی server-side و بدون فراخوانی AI. اگر بعداً AI افزوده شد، فقط server-side با کلید محرمانه و کنترل مصرف/رضایت.

## داده و API
جدول آینده brand_voice(id, owner_id, name, audience, tone_traits_json, do_json, dont_json, examples_json, updated_at).
API آینده: POST /api/brand-voice و GET/PUT /api/brand-voice/{id} با احراز هویت و CSRF. MVP می‌تواند با export کار کند.

## هزینه، ریسک و حریم خصوصی
هزینه پایین تا متوسط؛ داده تجاری ممکن است محرمانه باشد. دسترسی محدود، حذف کامل، TLS، CSRF protection و retention روشن لازم است. داده مشتریان/کارکنان در مثال‌ها وارد نشود.

## KPI و نقشه راه
ساخت اولین برگه در کمتر از ۵ دقیقه، نرخ export و بازگشت ۳۰روزه. هفته ۱ مصاحبه ۸ کسب‌وکار؛ هفته ۲ template؛ هفته ۳ تست UX/RTL؛ هفته ۴ بررسی willingness-to-pay.
