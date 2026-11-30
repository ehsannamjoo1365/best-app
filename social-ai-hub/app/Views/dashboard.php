<!doctype html>
<html lang="fa" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f5f7fb"><link rel="manifest" href="manifest.json">
<link rel="stylesheet" href="assets/css/app.css"><title>Social AI Hub</title>
</head>
<body>
<aside class="sidebar">
<div class="brand">✦ Social AI Hub</div>
<a class="active" href="index.php">داشبورد</a><a href="#accounts">حساب‌های اجتماعی</a><a href="#content">مدیریت محتوا</a><a href="#assistant">دستیار هوشمند</a>
<div class="side-bottom"><form method="post" action="index.php?action=logout"><?= csrf_field() ?><button class="secondary" type="submit">خروج از حساب</button></form></div>
</aside>
<main class="main">
<header class="topbar"><div><small>فضای کاری</small><strong><?= e($user['name']) ?></strong></div><button id="themeToggle" class="secondary" type="button">تغییر پوسته</button></header>
<section class="welcome"><span>پنل مدیریت یکپارچه</span><h1>سلام <?= e($user['name']) ?> 👋</h1><p>فضای کاری تو برای مدیریت هوشمند شبکه‌های اجتماعی آماده است.</p></section>
<section class="stats">
<?php if ($statsAvailable): ?>
<article><small>حساب‌های ثبت‌شده</small><strong><?= $accounts ?></strong></article><article><small>محتوا و پست‌ها</small><strong><?= $posts ?></strong></article>
<?php else: ?>
<article><small>حساب‌های ثبت‌شده</small><strong>نامشخص</strong></article><article><small>محتوا و پست‌ها</small><strong>نامشخص</strong></article>
<p role="status">دریافت آمار از پایگاه داده ناموفق بود. لطفاً بعداً دوباره تلاش کنید.</p>
<?php endif; ?>
<article><small>دستیار هوشمند</small><strong>نیازمند تنظیم API</strong></article>
</section>
<section class="panel" id="accounts"><h2>حساب‌های اجتماعی</h2><p>اتصال هر شبکه به API رسمی و مجوز همان پلتفرم نیاز دارد. در نسخه فعلی اتصال واقعی انجام نشده است.</p><div class="platforms"><span>Instagram</span><span>Telegram</span><span>YouTube</span><span>WhatsApp</span><span>TikTok</span><span>Facebook</span><span>X</span><span>LinkedIn</span><span>Rubika</span><span>Eitaa</span></div></section>
<section class="panel" id="content"><h2>مدیریت محتوا</h2><p>ساختار ذخیره‌سازی پست‌ها آماده است؛ فرم ایجاد، تقویم زمان‌بندی و انتشار خودکار هنوز پیاده‌سازی نشده‌اند.</p></section>
<footer>Social AI Hub · نسخه پایه · محیط MVP</footer>
</main>
<div class="ai-fab" id="aiFab" aria-label="باز کردن دستیار هوش مصنوعی" role="button" tabindex="0">✦</div>
<section class="ai-panel" id="aiPanel" aria-label="دستیار هوش مصنوعی">
<header><strong>همراه هوشمند</strong><button id="aiClose" type="button" class="secondary">×</button></header>
<div class="ai-messages" id="aiMessages"><div class="bot-msg">سلام! برای استفاده از پاسخ هوشمند، مدیر سامانه باید کلید API را فقط در تنظیمات سرور وارد کند.</div></div>
<form id="aiForm"><input id="aiInput" placeholder="پیامت را بنویس..." maxlength="4000" required><button type="submit">ارسال</button></form>
</section>
<script>window.APP_CSRF=<?= json_encode($_SESSION['csrf'], JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) ?>;</script>
<script src="assets/js/app.js" defer></script>
</body></html>
