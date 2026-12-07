# Telegram Serverless Hub (Cloudflare Workers)

این نسخه جایگزین اجرای دائمی Python/Long Polling است. چهار ربات مستقل از طریق Telegram Webhook در یک Worker اجرا می‌شوند و اطلاعات مقصدها در Cloudflare D1 نگهداری می‌شود.

## معماری

- `robert`: دستیار و دریافت درخواست پشتیبانی
- `group`: پیام خوشامدگویی، `/rules` و `/id`
- `robot02`: ثبت مقصد و ارسال اعلان مالک‌محور
- `market`: گزارش رمزارزها و بازارهای جهانی، ثبت مقصد، پیش‌نمایش و ارسال فوری
- یک پایگاه D1 با جداسازی داده بر اساس `bot_id`
- دو Cron در UTC: ساعت 05:30 و 16:30، معادل 09:00 و 20:00 به وقت تهران

## هزینه و محدودیت

می‌توان ابتدا از Workers Free و D1 Free استفاده کرد. سقف‌های رسمی فعلی Workers Free شامل 100,000 درخواست در روز و 10ms زمان CPU برای هر اجراست. D1 Free شامل 5 میلیون ردیف خوانده‌شده در روز، 100,000 ردیف نوشته‌شده در روز و 5GB فضای مجموع حساب است. عبور از سقف رایگان می‌تواند اجرای درخواست یا کوئری را متوقف کند. گزارش بازار چند منبع داده را فراخوانی می‌کند؛ اگر محدودیت CPU پلن رایگان در اجرای Cron رد شود، باید مصرف واقعی را بررسی و در صورت نیاز پلن Workers را ارتقا داد. هیچ هزینه‌ای را بدون تأیید کاربر فعال نکنید.

## راه‌اندازی

1. در Cloudflare حساب بساز و Workers & Pages را فعال کن.
2. در بخش D1 یک دیتابیس با نام دقیق `telegram-hub-db` بساز.
3. شناسه دیتابیس را در `wrangler.jsonc` به‌جای `REPLACE_WITH_D1_DATABASE_ID` قرار بده و این تغییر را در GitHub ذخیره کن.
4. در مخزن `best-app` به مسیر Settings → Secrets and variables → Actions برو و Secretهای زیر را بساز:
   - `CLOUDFLARE_API_TOKEN`: توکن API با مجوز ویرایش Workers و D1 برای همان حساب
   - `CLOUDFLARE_ACCOUNT_ID`: شناسه حساب Cloudflare
   - `TELEGRAM_OWNER_ID`: شناسه عددی مالک تلگرام
   - `ROBERT_BOT_TOKEN`, `GROUP_BOT_TOKEN`, `ROBOT02_BOT_TOKEN`, `MARKET_BOT_TOKEN`: چهار توکن مستقل
   - `ROBERT_WEBHOOK_SECRET`, `GROUP_WEBHOOK_SECRET`, `ROBOT02_WEBHOOK_SECRET`, `MARKET_WEBHOOK_SECRET`: چهار رشته تصادفی مستقل (فقط حروف انگلیسی، عدد، خط تیره و زیرخط)
   - اختیاری: `OPENAI_API_KEY`
5. در Actions گردش‌کار `Deploy Telegram Serverless Hub` را با `Run workflow` اجرا کن. ابتدا تست‌ها اجرا می‌شوند، سپس schema پایگاه داده اعمال و Worker منتشر می‌شود.
6. آدرس Worker از خروجی مرحله Deploy مشخص می‌شود و معمولاً به شکل `https://ehsan-telegram-hub.<subdomain>.workers.dev` است.
7. مقدار آدرس واقعی Worker را با نام Secret به نام `WORKER_BASE_URL` در همان مخزن GitHub ذخیره کن.
8. دوباره گردش‌کار `Deploy Telegram Serverless Hub` را اجرا کن؛ مرحله آخر به‌صورت خودکار Webhook هر چهار ربات را ثبت می‌کند. اگر نمی‌خواهی از این مرحله خودکار استفاده کنی، می‌توانی Webhookها را دستی تنظیم کنی. توکن‌ها و secretها را در چت یا فایل GitHub ننویس:

```bash
curl -X POST "https://api.telegram.org/bot${ROBERT_BOT_TOKEN}/setWebhook" \
  -H 'Content-Type: application/json' \
  -d "{\"url\":\"${WORKER_URL}/webhook/robert\",\"secret_token\":\"${ROBERT_WEBHOOK_SECRET}\",\"allowed_updates\":[\"message\"]}"
```

برای سه ربات دیگر، نام متغیرها و مسیر را به‌ترتیب به `GROUP` و `/webhook/group`، `ROBOT02` و `/webhook/robot02`، و `MARKET` و `/webhook/market` تغییر بده. پاسخ Telegram باید `ok: true` باشد.

## تست پس از استقرار

- بازکردن `GET /health` باید JSON با `ok: true` برگرداند.
- در گفت‌وگوی خصوصی هر ربات `/start` را بفرست.
- Robert: دستور `/support تست` را امتحان کن؛ مالک باید قبلاً به ربات `/start` داده باشد.
- Group: ربات را به گروه آزمایشی اضافه کن و خوشامدگویی و `/rules` را بررسی کن.
- Robot 02: مالک `/register_here` را در گروه آزمایشی و سپس `/notify پیام آزمایشی` را در خصوصی اجرا کند.
- Market: مالک `/preview`، ثبت مقصد و `/sendnow` را آزمایش کند.

## امنیت و عملیات

- توکن‌ها و webhook secretها فقط در Cloudflare Worker Secrets ذخیره می‌شوند؛ هرگز آن‌ها را در GitHub، issue یا چت قرار نده.
- Webhook با هدر `X-Telegram-Bot-Api-Secret-Token` اعتبارسنجی می‌شود.
- هر Webhook پس از اعتبارسنجی Secret، با binding به نام `WEBHOOK_RATE_LIMITER` بر اساس ترکیب ربات و شناسه گفتگو محدود می‌شود: ۶۰ Update در ۶۰ ثانیه. در صورت عبور، پاسخ 429 با `Retry-After: 60` داده می‌شود؛ اگر binding در دسترس نباشد، درخواست با 503 متوقف می‌شود.
- محدودیت Cloudflare تقریبی و مستقل در هر موقعیت جغرافیایی است و سقف سخت سراسری محسوب نمی‌شود. `namespace_id` برابر `71261207` باید در حساب Cloudflare برای این پروژه یکتا بماند؛ پیش از Deploy، نبود تداخل آن با Workerهای دیگر حساب را بررسی کنید.
- اگر رباتی قبلاً با `getUpdates`/Long Polling اجرا می‌شود، آن پردازش را پیش از فعال‌کردن Webhook متوقف کن؛ دو روش را نمی‌توان هم‌زمان برای یک ربات استفاده کرد.
- خطاهای پردازش در Worker Logs ثبت می‌شوند و برای تحویل مجدد، در صورت خطا پاسخ 500 داده می‌شود.
- گزارش بازار به CoinGecko، Alternative.me و Yahoo Finance وابسته است؛ دسترس‌پذیری و تأخیر داده‌ها تضمین‌شده نیست.
- این نسخه از SQLite محلی استفاده نمی‌کند؛ مقصدها و شناسه updateها در D1 ذخیره می‌شوند.
