<?php
require __DIR__.'/config/database.php';
require __DIR__.'/includes/functions.php';
if (!empty($_SESSION['user'])) { header('Location: dashboard.php'); exit; }
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $stmt = $pdo->prepare('SELECT id, name, username, password, role FROM users WHERE username = ? LIMIT 1');
    $stmt->execute([trim($_POST['username'] ?? '')]);
    $user = $stmt->fetch();
    if ($user && password_verify($_POST['password'] ?? '', $user['password'])) {
        session_regenerate_id(true);
        unset($user['password']);
        $_SESSION['user'] = $user;
        header('Location: dashboard.php'); exit;
    }
    $error = 'Invalid username or password.';
}
page_header('Login');
?>
<div class="row justify-content-center"><div class="col-md-5"><div class="card shadow-sm"><div class="card-body p-4">
<h1 class="h3 mb-3">PAWCARE Login</h1>
<?php if (isset($_GET['created'])): ?><div class="alert alert-success">Administrator created. Please log in.</div><?php endif; ?>
<?php if ($error): ?><div class="alert alert-danger"><?=h($error)?></div><?php endif; ?>
<form method="post"><input type="hidden" name="csrf" value="<?=h(csrf_token())?>">
<label class="form-label">Username</label><input class="form-control mb-3" name="username" autocomplete="username" required>
<label class="form-label">Password</label><input type="password" class="form-control mb-3" name="password" autocomplete="current-password" required>
<button class="btn btn-success w-100">Login</button></form>
<p class="small text-muted mt-3 mb-0">First time? <a href="setup-admin.php">Create the first administrator account</a>.</p>
</div></div></div></div>
<?php page_footer(); ?>
