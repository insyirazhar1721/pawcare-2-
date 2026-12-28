<?php
require __DIR__.'/../includes/functions.php'; require __DIR__.'/../config/database.php'; require_role(['admin','staff']);
$stmt=$pdo->prepare('SELECT * FROM animals WHERE id=?'); $stmt->execute([(int)($_GET['id']??0)]); $a=$stmt->fetch();
if (!$a) { http_response_code(404); exit('Animal not found.'); }
page_header('Edit animal'); ?><h1 class="h2 mb-3">Edit <?=h($a['name'])?></h1><?php require __DIR__.'/form.php'; animal_form($a, 'update.php', 'Update animal'); page_footer(); ?>
