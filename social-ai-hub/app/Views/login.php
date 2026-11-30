<!doctype html>
<html lang="fa" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ورود | Social AI Hub</title><link rel="stylesheet" href="assets/css/app.css"></head>
<body class="auth-page">
<form class="auth-card" method="post" action="index.php?action=login">
<h1>ورود به Social AI Hub</h1><p><?= e(take_flash()) ?></p><?= csrf_field() ?>
<label>ایمیل<input type="email" name="email" required maxlength="190" autocomplete="email"></label>
<label>گذرواژه<input type="password" name="password" required autocomplete="current-password"></label>
<button type="submit">ورود</button><a href="index.php?action=register">ساخت حساب جدید</a>
</form></body></html>
