# Small Event RSVP & Check-in

**تاریخ طرح:** 2026-12-15  
**وضعیت:** ایده و مشخصات پیشنهادی؛ هنوز کد MVP، تست یا استقرار انجام نشده است.

## مسئله و ارزش پیشنهادی
برگزارکننده تلگرامی برای شمارش حضور و پاسخ RSVP نیازمند فرم سبک است؛ بدون نیاز به اپ جداگانه.

مینی‌اپ مستقل از Telegram Hub: صفحه رویداد، RSVP بله/خیر/شاید، ظرفیت، کد check-in یک‌بارمصرف و نمای میزبان. MVP اول بدون پرداخت و بدون اطلاعات حساس.

## مخاطب و سن مناسب
۱۸+؛ برگزارکنندگان رویدادهای کوچک و اعضای دعوت‌شده

## تحقیق بازار و رقبا
Telegram Mini Apps محیط درون‌تلگرامی برای خدمات تعاملی فراهم می‌کنند؛ Terms رسمی Telegram برای ارائه‌دهندگان ثالث الزامات جداگانه دارد. بازار event RSVP دارای رقبایی مانند Partiful و Luma است؛ تمرکز این ایده روی دعوت‌شده‌های تلگرام است.

**رقبا:** Luma، Partiful، Google Forms؛ مزیت بالقوه تجربه درون تلگرام و لینک دعوت محدود.

## جریان صفحات و UX
deep link رویداد → auth با initData → خلاصه و قوانین → RSVP → کارت تأیید → check-in میزبان → خروجی شمارش بدون نام‌های غیرضروری.

## ویژگی‌های MVP و مرزبندی قابلیت‌ها
auth با endpoint موجود؛ CRUD رویداد و RSVP در D1 نیازمند پیاده‌سازی؛ check-in token امضاشده و کوتاه‌عمر؛ no payment.

## مدل درآمد و قیمت‌گذاری
هزینه ثابت برگزارکننده برای رویدادهای پرتعداد یا پلن ماهانه؛ اگر خدمات دیجیتال داخل Telegram فروخته شود، Stars لازم است. هیچ درگاه فعلی ادعا نمی‌شود.

## هزینه، ریسک و حریم خصوصی
کم تا متوسط؛ ذخیره حداقلی و D1. ریسک جعل RSVP، scraping لینک و داده شرکت‌کننده؛ لینک‌های محدود و rate limit لازم.

## معیارهای موفقیت
نرخ تکمیل RSVP، نرخ check-in، رویداد تکراری برگزارکننده، گزارش سوءاستفاده.

## مشخصات فنی و معماری
Telegram Mini App frontend؛ Worker API؛ D1؛ HMAC signed invite/check-in token؛ host role; expiration; CSRF/origin checks.

## دیتابیس و API
events(id,owner_id,title,start_at,capacity,visibility); rsvps(event_id,user_id,status,created_at); checkins(event_id,user_id,token_hash,checked_at). API POST /events; GET /events/:id; POST /events/:id/rsvp; POST /events/:id/checkin.

## نقشه راه
۱) مدل تهدید و privacy; ۲) schema + migrations; ۳) RSVP API; ۴) host check-in UI; ۵) تست تکرار، ظرفیت، انقضا و auth؛ ۶) pilot بدون پرداخت.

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
