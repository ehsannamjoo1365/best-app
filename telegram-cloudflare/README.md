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
3. شناسه دیتابیس موجود در `wrangler.jsonc` را با دیتابیس حساب خودت تطبیق بده. در مخزن فعلی شناسه `telegram-hub-db` از قبل ثبت شده است؛ اگر این دیتابیس در حساب Cloudflare انتخاب‌شده وجود ندارد، پیش از استقرار شناسه صحیح را جایگزین کن.
4. در مخزن `best-app` به مسیر Settings → Secrets and variables → Actions برو و Secretهای زیر را بساز:
   - `CLOUDFLARE_API_TOKEN`: توکن API با مجوز ویرایش Workers و D1 برای همان حساب
   - `CLOUDFLARE_ACCOUNT_ID`: شناسه حساب Cloudflare
   - `TELEGRAM_OWNER_ID`: اختیاری؛ پس از اجرای `/myid` در گفت‌وگوی خصوصی ربات Robert، شناسه عددی را در این Secret قرار بده تا فرمان‌های مدیریتی فعال شوند. اگر خالی باشد، فرمان‌های مالک غیرفعال می‌مانند.
   - `ROBERT_BOT_TOKEN`, `GROUP_BOT_TOKEN`, `ROBOT02_BOT_TOKEN`, `MARKET_BOT_TOKEN`: چهار توکن مستقل
   - `ROBERT_WEBHOOK_SECRET`, `GROUP_WEBHOOK_SECRET`, `ROBOT02_WEBHOOK_SECRET`, `MARKET_WEBHOOK_SECRET`: چهار رشته تصادفی مستقل (فقط حروف انگلیسی، عدد، خط تیره و زیرخط)
   - اختیاری: `OPENAI_API_KEY`
5. در Actions گردش‌کار `Deploy Telegram Serverless Hub` را با `Run workflow` اجرا کن. ابتدا تست‌ها اجرا می‌شوند، سپس schema دیتابیس اعمال و Worker با فایل موقت Secrets در همان استقرار منتشر می‌شود. این ترتیب باعث می‌شود Secretها پیش از ساخته‌شدن Worker بارگذاری نشوند. فایل موقت فقط در Runner ساخته و پس از استقرار پاک می‌شود.
6. آدرس Worker از خروجی مرحله Deploy مشخص می‌شود و معمولاً به شکل `https://ehsan-telegram-hub.<subdomain>.workers.dev` است.
7. اگر خروجی Wrangler آدرس `workers.dev` را نشان نداد، ابتدا فعال‌بودن دامنه `workers.dev` را در تنظیمات حساب Cloudflare بررسی کن؛ در صورت نیاز مقدار `WORKER_BASE_URL` را به‌عنوان Secret در GitHub ثبت کن.
8. پس از استقرار، در ربات Robert دستور `/myid` را بفرست و در صورت نیاز `TELEGRAM_OWNER_ID` را ثبت کن. سپس گردش‌کار را دوباره اجرا کن تا Secret مالک به Worker برسد و دسترسی‌های مدیریتی فعال شوند. در صورت موفقیت استقرار و وجود URL، مرحله پایانی Webhook هر چهار ربات را ثبت می‌کند. اگر نمی‌خواهی از این مرحله خودکار استفاده کنی، می‌توانی Webhookها را دستی تنظیم کنی. توکن‌ها و secretها را در چت یا فایل GitHub ننویس:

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
- اگر رباتی قبلاً با `getUpdates`/Long Polling اجرا می‌شود، آن پردازش را پیش از فعال‌کردن Webhook متوقف کن؛ دو روش را نمی‌توان هم‌زمان برای یک ربات استفاده کرد.
- خطاهای پردازش در Worker Logs ثبت می‌شوند و برای تحویل مجدد، در صورت خطا پاسخ 500 داده می‌شود.
- گزارش بازار به CoinGecko، Alternative.me و Yahoo Finance وابسته است؛ دسترس‌پذیری و تأخیر داده‌ها تضمین‌شده نیست.
- این نسخه از SQLite محلی استفاده نمی‌کند؛ مقصدها و شناسه updateها در D1 ذخیره می‌شوند.


## Telegram Mini App

- رابط مینی‌اپ در `mini-apps/telegram-mini-app/public/` قرار دارد و از مسیر `/mini-app/` روی همان Worker ارائه می‌شود.
- API احراز هویت `POST /mini-app/api/auth` داده خام Telegram `initData` را با HMAC سمت سرور بررسی می‌کند؛ توکن ربات به مرورگر ارسال نمی‌شود.
- پس از استقرار، دامنه Worker را در BotFather برای Web App ثبت کن (دستور `/setdomain`) تا Telegram اجازه بازکردن مینی‌اپ را بدهد.
- برای جلوگیری از تغییر ناخواسته منوی ربات Robert، تنظیم دکمه Mini App به‌صورت پیش‌فرض غیرفعال است؛ فقط اگر Secret با نام `ENABLE_MINI_APP_MENU` و مقدار دقیق `true` در GitHub Actions تعریف شود، پس از استقرار دکمه منو به Mini App متصل می‌شود.
- اتصال حساب‌های شبکه اجتماعی، انتشار زمان‌بندی‌شده، همگام‌سازی داده‌های وب‌اپ و پرداخت هنوز در این نسخه فعال نیستند.
- Worker جدید با نام `ehsan-telegram-hub` ساخته می‌شود؛ Worker موجود `esi3729` عمداً تغییر داده یا حذف نمی‌شود.


**حداقل Secrets لازم برای استقرار Mini App:** `CLOUDFLARE_API_TOKEN` و `ROBERT_BOT_TOKEN`. مقدار `ROBERT_WEBHOOK_SECRET` به‌طور خودکار تولید می‌شود؛ ربات‌های دیگر و شناسه مالک اختیاری‌اند.

## Service sales page (not a live deployment)

The Telegram Hub service descriptions and reusable order-enquiry page are in [`../service-sales/`](../service-sales/). The Group and Admin Announcement offers are **pilot-review only** until the Worker, bot credentials, Telegram permissions and real message delivery are tested. The page's enquiry form only copies text; it does not create an order or accept payment.
