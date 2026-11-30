<?php
declare(strict_types=1);

function register_user(): never
{
    verify_csrf();
    $name = trim((string)($_POST['name'] ?? ''));
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $password = (string)($_POST['password'] ?? '');

    if ($name === '' || mb_strlen($name) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL)
        || strlen($password) < 12 || strlen($password) > 4096) {
        flash('نام، ایمیل معتبر و گذرواژه حداقل ۱۲ کاراکتری لازم است.');
        redirect('index.php?action=register');
    }

    try {
        $pdo = db();
        $pdo->beginTransaction();
        $stmt = $pdo->prepare('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)');
        $stmt->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT)]);
        $uid = (int)$pdo->lastInsertId();

        $ws = $pdo->prepare('INSERT INTO workspaces(name,owner_id) VALUES(?,?)');
        $ws->execute(['فضای کاری من', $uid]);
        $wid = (int)$pdo->lastInsertId();

        $mem = $pdo->prepare("INSERT INTO workspace_members(workspace_id,user_id,role) VALUES(?,?,'owner')");
        $mem->execute([$wid, $uid]);
        $pdo->commit();

        session_regenerate_id(true);
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
        $_SESSION['user'] = ['id'=>$uid, 'name'=>$name, 'email'=>$email, 'workspace_id'=>$wid];
        redirect('index.php');
    } catch (Throwable $ex) {
        if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
        error_log('Social AI Hub registration error: ' . $ex->getMessage());
        flash('ثبت‌نام انجام نشد. ایمیل یا تنظیمات سرور را بررسی کنید.');
        redirect('index.php?action=register');
    }
}

function login_user(): never
{
    verify_csrf();
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $password = (string)($_POST['password'] ?? '');
    $now = time();
    $attempts = $_SESSION['login_attempts'] ?? ['count'=>0, 'until'=>0];

    if (($attempts['until'] ?? 0) > $now) {
        flash('به دلیل تلاش‌های ناموفق، ورود موقتاً محدود شده است. کمی بعد دوباره تلاش کنید.');
        redirect('index.php?action=login');
    }

    try {
        $stmt = db()->prepare("SELECT id,name,email,password_hash FROM users WHERE email=? AND status='active' LIMIT 1");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            $count = (int)($attempts['count'] ?? 0) + 1;
            $_SESSION['login_attempts'] = ['count'=>$count, 'until'=>$count >= 5 ? $now + 300 : 0];
            flash('ایمیل یا گذرواژه صحیح نیست.');
            redirect('index.php?action=login');
        }

        unset($_SESSION['login_attempts']);
        $w = db()->prepare('SELECT w.id FROM workspaces w JOIN workspace_members m ON m.workspace_id=w.id WHERE m.user_id=? ORDER BY w.id LIMIT 1');
        $w->execute([(int)$user['id']]);
        $workspaceId = (int)($w->fetchColumn() ?: 0);
        if ($workspaceId < 1) {
            flash('برای این حساب فضای کاری فعالی پیدا نشد.');
            redirect('index.php?action=login');
        }

        session_regenerate_id(true);
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
        $_SESSION['user'] = [
            'id'=>(int)$user['id'], 'name'=>$user['name'], 'email'=>$user['email'],
            'workspace_id'=>$workspaceId
        ];
        redirect('index.php');
    } catch (Throwable $ex) {
        error_log('Social AI Hub login error: ' . $ex->getMessage());
        flash('فعلاً امکان ورود وجود ندارد؛ تنظیمات سرور را بررسی کنید.');
        redirect('index.php?action=login');
    }
}

function logout_user(): never
{
    verify_csrf();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires'=>time()-42000, 'path'=>$params['path'], 'domain'=>$params['domain'],
            'secure'=>$params['secure'], 'httponly'=>$params['httponly'], 'samesite'=>'Lax'
        ]);
    }
    session_destroy();
    redirect('index.php?action=login');
}
