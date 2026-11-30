<!doctype html>
<html lang="fa" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ثبت‌نام | Social AI Hub</title><link rel="stylesheet" href="assets/css/app.css"></head>
<body class="auth-page">
<form class="auth-card" method="post" action="index.php?action=register">
<h1>ساخت حساب Social AI Hub</h1><p><?= e(take_flash()) ?></p><?= csrf_field() ?>
<label>نام<input name="name" required maxlength="100" autocomplete="name"></label>
<label>ایمیل<input type="email" name="email" required maxlength="190" autocomplete="email"></label>
<label>گذرواژه (حداقل ۱۲ کاراکتر)<input type="password" name="password" required minlength="12" maxlength="4096" autocomplete="new-password"></label>
<button type="submit">ثبت‌نام</button><a href="index.php?action=login">قبلاً حساب ساخته‌ام</a>
</form></body></html>
