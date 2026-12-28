<?php
require __DIR__.'/config/database.php';
require __DIR__.'/includes/functions.php';
$count = (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
$message = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $count === 0) {
    verify_csrf();
    $name = trim($_POST['name'] ?? '');
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';
    if ($name === '' || $username === '' || strlen($password) < 8) {
        $message = 'Fill in all fields. Password must contain at least 8 characters.';
    } else {
        $stmt = $pdo->prepare("INSERT INTO users (name, username, password, role) VALUES (?, ?, ?, 'admin')");
        $stmt->execute([$name, $username, password_hash($password, PASSWORD_DEFAULT)]);
        header('Location: login.php?created=1'); exit;
    }
}
page_header('Initial administrator setup');
?>
<div class="row justify-content-center"><div class="col-md-6"><div class="card shadow-sm"><div class="card-body p-4">
<h1 class="h3">Create first administrator</h1>
<?php if ($count > 0): ?><div class="alert alert-info">An account already exists. Setup is disabled. <a href="login.php">Go to login</a>.</div>
<?php else: ?>
<p>Create a real admin account. Use a strong password and keep it private.</p>
<?php if ($message): ?><div class="alert alert-danger"><?=h($message)?></div><?php endif; ?>
<form method="post"><input type="hidden" name="csrf" value="<?=h(csrf_token())?>">
<label class="form-label">Full name</label><input class="form-control mb-3" name="name" required>
<label class="form-label">Username</label><input class="form-control mb-3" name="username" required>
<label class="form-label">Password (minimum 8 characters)</label><input type="password" class="form-control mb-3" name="password" minlength="8" required>
<button class="btn btn-success">Create administrator</button></form>
<?php endif; ?></div></div></div></div>
<?php page_footer(); ?>
