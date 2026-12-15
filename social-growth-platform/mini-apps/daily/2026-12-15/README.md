# Content Angle Workshop for Local Businesses

**تاریخ طرح:** 2026-12-15  
**وضعیت:** ایده و مشخصات پیشنهادی؛ هنوز کد MVP، تست یا استقرار انجام نشده است.

## مسئله و ارزش پیشنهادی
کسب‌وکار کوچک نمی‌داند از یک محصول/خدمت چند زاویه محتوایی بسازد و چگونه آن را برای هر شبکه به draft تبدیل کند.

ابزار راهنمای پرسش‌محور برای ساخت ۵ زاویه محتوا، hook و CTA؛ خروجی فقط متن قابل کپی و ذخیره draft محلی است، نه انتشار.

## مخاطب و سن مناسب
۱۸+؛ کسب‌وکارهای کوچک و فریلنسرها

## تحقیق بازار و رقبا
Sprout Social 2026 report بر تفاوت رفتار مخاطب در شبکه‌ها و اهمیت محتوای انسانی تأکید دارد. تقاضای مدیریت محتوا و تطبیق پیام وجود دارد؛ رقابت شدید است.

**رقبا:** Buffer, Later, Hootsuite, Canva content planner؛ تمایز: ابزار سبک فارسی برای زاویه‌یابی و CTA محلی بدون ادعای اتصال API.

## جریان صفحات و UX
انتخاب نوع کسب‌وکار → هدف محتوا → انتخاب مخاطب → تولید دستی/قالبی ۵ زاویه → ویرایش → ذخیره draft → کپی متن.

## ویژگی‌های MVP و مرزبندی قابلیت‌ها
با frontend فعلی سازگار: form + rule-based templates؛ localStorage draft؛ زبان فارسی/انگلیسی موجود. بدون AI backend، scheduling یا analytics.

## مدل درآمد و قیمت‌گذاری
Freemium؛ بسته قالب‌های تخصصی یا کارگاه/اشتراک برای آژانس‌ها؛ قیمت باید با مصاحبه بازار تست شود. پرداخت فعلاً وجود ندارد.

## هزینه، ریسک و حریم خصوصی
کم؛ بدون API AI در MVP. ریسک محتوای کلیشه‌ای، ادعای تبلیغاتی و نگهداری داده محلی.

## معیارهای موفقیت
تعداد draftهای کامل‌شده، نرخ export/copy، استفاده هفتگی، بازگشت کاربران، کیفیت ارزیابی‌شده توسط کاربر.

## مشخصات فنی و معماری
Static browser app; TypeScript/JS موجود در پشته فعلی؛ template engine deterministic; localStorage namespaced; i18n one-language-at-a-time.

## دیتابیس و API
بدون سرور در MVP؛ draft {id,businessType,goal,audience,angle,hook,cta,language,updatedAt}. API ندارد.

## نقشه راه
۱) طراحی flow؛ ۲) template library؛ ۳) ذخیره/ویرایش؛ ۴) RTL/LTR و accessibility؛ ۵) تست persistence و زبان؛ ۶) مصاحبه با ۱۰ کسب‌وکار.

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
