# Opt-in Group Operations Digest

**تاریخ طرح:** 2026-12-15  
**وضعیت:** ایده و مشخصات پیشنهادی؛ هنوز کد MVP، تست یا استقرار انجام نشده است.

## مسئله و ارزش پیشنهادی
مدیر گروه نیاز دارد رویدادهای عملیاتی مجاز و اعلان‌های ثبت‌شده را در یک نمای خلاصه مرور کند، بدون ارسال انبوه یا جمع‌آوری اطلاعات اضافه.

مینی‌اپ مدیرمحور برای مرور وضعیت مقصدهای مجاز، خلاصه اعلان‌های اخیر و چک‌لیست عملیات؛ مکمل Telegram Hub و نه جایگزین ربات‌ها.

## مخاطب و سن مناسب
۱۸+؛ مدیران گروه و انجمن‌های کوچک

## تحقیق بازار و رقبا
Telegram Bot API از قابلیت‌های ربات و مینی‌اپ پشتیبانی می‌کند؛ Telegram رسماً Stars را برای خرید کالا/خدمات دیجیتال داخل Telegram لازم می‌داند. تقاضای دقیق این micro-SaaS هنوز باید با مصاحبه مشتری سنجیده شود.

**رقبا:** Manybot، Controller Bot و داشبوردهای مدیریت گروه؛ تمایز: خلاصه عملیات consent-first و اتصال بومی به ساختار D1 همین مخزن.

## جریان صفحات و UX
Telegram launch/auth → داشبورد خلاصه → فهرست مقصدهای ثبت‌شده → فیلتر بازه زمانی → جزئیات اعلان‌های مالک‌محور → تنظیمات حریم خصوصی.

## ویژگی‌های MVP و مرزبندی قابلیت‌ها
طرح مفهومی؛ قابلیت فعال ادعا نمی‌شود. استفاده از initData auth موجود در Mini App، endpointهای Worker فقط پس از احراز هویت، query محدود D1 و audit event.

## مدل درآمد و قیمت‌گذاری
مدل احتمالی اشتراک B2B برای مدیران چندگروهی؛ اگر فروش دیجیتال داخل Telegram باشد، فقط Stars طبق سیاست رسمی. فعلاً پرداختی پیاده نشده.

## هزینه، ریسک و حریم خصوصی
کم تا متوسط، به دلیل reuse Worker/D1؛ هزینه نگهداری و سقف رایگان Cloudflare باید پایش شود. ریسک دسترسی غیرمجاز به داده گروه.

## معیارهای موفقیت
مدیران فعال هفتگی، زمان رسیدن به digest، تعداد رخدادهای مشاهده‌شده، خطای مجوز صفر.

## مشخصات فنی و معماری
Cloudflare Worker + D1؛ initData verification سمت سرور؛ RBAC مالک/مدیر؛ pagination؛ rate limiting؛ no secrets in client.

## دیتابیس و API
groups(bot_id,chat_id,owner_id); digest_events(id,bot_id,chat_id,event_type,payload_min,created_at); access_roles. API: GET /mini-app/api/digest?from=&to= ؛ همه درخواست‌ها auth + scope check.

## نقشه راه
۱) threat model و دسترسی؛ ۲) schema migration جداگانه؛ ۳) endpoint read-only؛ ۴) UI و pagination؛ ۵) تست auth، rate-limit و D1 query. عدم deploy تا تست و مجوز.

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
