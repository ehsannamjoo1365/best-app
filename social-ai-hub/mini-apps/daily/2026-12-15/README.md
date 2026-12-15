# Multilingual Brand Voice QA Desk

**تاریخ طرح:** 2026-12-15  
**وضعیت:** ایده و مشخصات پیشنهادی؛ هنوز کد MVP، تست یا استقرار انجام نشده است.

## مسئله و ارزش پیشنهادی
تیم‌ها متن فارسی/انگلیسی را ترجمه یا بازنویسی می‌کنند اما یکپارچگی لحن، CTA، زبان انتخابی و ادعاهای محصول را قبل از انتشار کنترل نمی‌کنند.

میز کنترل کیفیت draft: انتخاب زبان واحد، glossary برند، چک‌لیست لحن، اصطلاحات ممنوع و مقایسه نسخه‌ها؛ AI فقط کمک اختیاری بعد از پیکربندی امن سرور.

## مخاطب و سن مناسب
۱۸+؛ تیم‌های بازاریابی و کسب‌وکارهای چندزبانه

## تحقیق بازار و رقبا
Sprout Social 2026 نشان می‌دهد رفتار و انتظار مخاطبان بین شبکه‌ها تفاوت دارد و محتوای انسانی اولویت دارد؛ ابزارهای مدیریت محتوا مثل Hootsuite و Sprout رقبا هستند. نیاز به QA چندزبانه باید با آژانس‌ها اعتبارسنجی شود.

**رقبا:** Grammarly Business، Lokalise، Phrase، Sprout Social؛ تمایز: QA محتوای کوتاه فارسی/RTL و یکپارچگی لحن برند.

## جریان صفحات و UX
ساخت پروفایل برند → افزودن glossary → الصاق draft → انتخاب زبان مقصد → گزارش ناهماهنگی → اصلاح دستی/AI اختیاری → ثبت نسخه.

## ویژگی‌های MVP و مرزبندی قابلیت‌ها
فاز اول deterministic checks و UI فقط؛ AI endpoint مشروط به کلید server-side و consent. بدون OAuth، نشر، analytics یا پرداخت.

## مدل درآمد و قیمت‌گذاری
Freemium؛ اشتراک workspace/seat و بسته glossary برای آژانس‌ها؛ قیمت‌گذاری پس از pilot. پرداخت در پروژه فعلاً پیاده نشده.

## هزینه، ریسک و حریم خصوصی
کم تا متوسط؛ هزینه AI باید محدود/opt-in باشد. ریسک افشای محتوای محرمانه مشتری و ترجمه نادرست؛ عدم ارسال متن به AI به‌صورت پیش‌فرض.

## معیارهای موفقیت
نرخ خطاهای زبانی کشف‌شده، پذیرش پیشنهاد، بازبینی انسانی، بازگشت workspace، زمان QA.

## مشخصات فنی و معماری
PHP 8.x + MySQL + responsive RTL/PWA موجود؛ deterministic lint rules؛ CSRF, auth, rate limit؛ AI backend server-only optional.

## دیتابیس و API
brand_profiles(id,owner_id,name,default_language); glossary_terms(brand_id,source,target,notes); drafts(id,brand_id,language,body); qa_findings(draft_id,rule,severity,offset). API CRUD profile/glossary/draft + POST /qa; auth required.

## نقشه راه
۱) threat/privacy design؛ ۲) glossary schema؛ ۳) deterministic checks؛ ۴) UI و i18n؛ ۵) optional AI behind server config؛ ۶) security/accessibility tests.

## منابع تحقیق
- Sprout Social, 2026 Social Media Content Strategy Report: https://sproutsocial.com/insights/data/2026-social-media-content-strategy-report/
- Telegram Mini Apps Terms: https://telegram.org/tos/mini-apps
- Telegram Bot Features and Monetization: https://core.telegram.org/bots/features/
- Telegram Stars payments for digital goods: https://core.telegram.org/bots/payments-stars
- CoinGecko wallet tracking explainer: https://www.coingecko.com/learn/coingecko-wallet-tracking
- Coldhold watch-only product: https://coldhold.app/about/

منابع عمومی بالا فقط برای جهت‌دهی به مسئله/رقابت استفاده شده‌اند؛ آمار بازار اختصاصی، willingness-to-pay و تبدیل فروش هنوز اندازه‌گیری نشده و باید با مصاحبه و pilot بدون هزینه بررسی شود.

## محدودیت اجرا
هیچ secret یا داده حساس لازم نیست. هیچ تراکنش، درگاه، خرید، اشتراک، deploy یا انتشار انجام نشده است. هر پرداخت دیجیتال درون Telegram باید با سیاست رسمی Stars تطبیق داده شود. این سند ادعای قابلیت پیاده‌سازی‌شده ندارد.
