<?php
require __DIR__.'/../includes/functions.php'; require __DIR__.'/../config/database.php'; require_role(['admin','staff']);
$stmt=$pdo->prepare('SELECT * FROM animals WHERE id=?'); $stmt->execute([(int)($_GET['id']??0)]); $a=$stmt->fetch();
if (!$a) { http_response_code(404); exit('Animal not found.'); }
page_header('Animal details'); ?><h1 class="h2"><?=h($a['name'])?></h1><div class="card"><div class="card-body"><dl class="row">
<?php foreach (['type'=>'Type','breed'=>'Breed','age'=>'Age','gender'=>'Gender','weight'=>'Weight','health_status'=>'Health status','adoption_status'=>'Adoption status','vaccinated'=>'Vaccinated','rescue_date'=>'Rescue date','description'=>'Description','rescue_background'=>'Rescue background'] as $k=>$label): ?><dt class="col-sm-3"><?=h($label)?></dt><dd class="col-sm-9"><?=nl2br(h((string)$a[$k]))?></dd><?php endforeach; ?>
</dl><a class="btn btn-secondary" href="index.php">Back</a> <a class="btn btn-success" href="edit.php?id=<?=$a['id']?>">Edit</a></div></div><?php page_footer(); ?>
