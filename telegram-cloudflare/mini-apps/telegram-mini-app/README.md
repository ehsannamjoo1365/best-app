# Social AI Hub — Telegram Mini App

مسیر مستقل مینی‌اپ: `telegram-cloudflare/mini-apps/telegram-mini-app/`

## وضعیت نسخه
- رابط واکنش‌گرا با زبان فارسی/انگلیسی
- بارگذاری Telegram Web Apps SDK
- تأیید سمت سرور داده `initData` با توکن ربات Robert
- صفحهٔ پیش‌نمایش برای پیش‌نویس‌ها، شبکه‌ها، دستیار و تقویم

## مواردی که هنوز فعال نیستند
اتصال واقعی شبکه‌های اجتماعی، انتشار و زمان‌بندی، همگام‌سازی با PHP/MySQL وب‌اپ، پرداخت و امکانات مدیریتی. رابط فعلی عمداً آن‌ها را فعال نشان نمی‌دهد.

## استقرار
فایل‌های `public/` به‌عنوان static assets همان Cloudflare Worker سرو می‌شوند. آدرس مینی‌اپ:
`{WORKER_BASE_URL}/mini-app/`

برای باز شدن از منوی ربات، دامنه Worker را در BotFather با `/setdomain` ثبت کن. گردش‌کار استقرار، در صورت وجود Secret به نام `WORKER_BASE_URL`، منوی Web App ربات Robert را روی این URL تنظیم می‌کند.

## امنیت
توکن ربات فقط از Worker Secret با نام `ROBERT_BOT_TOKEN` خوانده می‌شود. اعتبارسنجی `initData` با HMAC-SHA-256 و کنترل تازگی `auth_date` سمت سرور انجام می‌شود. توکن هرگز به مرورگر ارسال نمی‌شود.
