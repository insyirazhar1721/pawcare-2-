<?php
require __DIR__.'/includes/functions.php';
require __DIR__.'/config/database.php';
require_login();
$animalCount = (int)$pdo->query('SELECT COUNT(*) FROM animals')->fetchColumn();
$careCount = (int)$pdo->query('SELECT COUNT(*) FROM care_records')->fetchColumn();
$availableCount = (int)$pdo->query("SELECT COUNT(*) FROM animals WHERE adoption_status='Available'")->fetchColumn();
page_header('Dashboard');
?>
<h1 class="h2">Welcome to PAWCARE</h1><p class="text-muted">Animal Rescue, Care Records and Adoption Management System</p>
<div class="row g-3 my-2">
<div class="col-md-4"><div class="card h-100"><div class="card-body"><div class="text-muted">Total animals</div><div class="display-6"><?= $animalCount ?></div></div></div></div>
<div class="col-md-4"><div class="card h-100"><div class="card-body"><div class="text-muted">Available for adoption</div><div class="display-6"><?= $availableCount ?></div></div></div></div>
<div class="col-md-4"><div class="card h-100"><div class="card-body"><div class="text-muted">Care records</div><div class="display-6"><?= $careCount ?></div></div></div></div>
</div>
<a class="btn btn-success" href="animals/index.php">Manage animals</a>
<?php page_footer(); ?>
