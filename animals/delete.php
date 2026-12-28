<?php
require __DIR__.'/../includes/functions.php'; require __DIR__.'/../config/database.php'; require_role(['admin']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.php'); exit; } verify_csrf();
$stmt=$pdo->prepare('DELETE FROM animals WHERE id=?'); $stmt->execute([(int)($_POST['id']??0)]);
header('Location: index.php?deleted=1'); exit;
