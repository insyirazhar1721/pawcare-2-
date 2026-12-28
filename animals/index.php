<?php
require __DIR__.'/../includes/functions.php';
require __DIR__.'/../config/database.php';
require_role(['admin','staff']);
$q = trim($_GET['q'] ?? '');
$sql = "SELECT id, name, type, breed, age, gender, health_status, adoption_status FROM animals";
$args = [];
if ($q !== '') { $sql .= " WHERE name LIKE ? OR breed LIKE ? OR type LIKE ?"; $like = "%{$q}%"; $args = [$like,$like,$like]; }
$sql .= " ORDER BY id DESC";
$stmt = $pdo->prepare($sql); $stmt->execute($args); $animals = $stmt->fetchAll();
page_header('Animal management');
?>
<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
<h1 class="h2 mb-0">Animal Management</h1><a class="btn btn-success" href="create.php">+ Add animal</a></div>
<form class="row g-2 mb-3"><div class="col-sm-8"><input class="form-control" name="q" value="<?=h($q)?>" placeholder="Search name, breed or type"></div><div class="col-auto"><button class="btn btn-outline-success">Search</button> <a class="btn btn-outline-secondary" href="index.php">Reset</a></div></form>
<div class="table-responsive"><table class="table table-striped table-hover align-middle"><thead><tr><th>Name</th><th>Type</th><th>Breed</th><th>Age</th><th>Gender</th><th>Status</th><th>Actions</th></tr></thead><tbody>
<?php foreach ($animals as $a): ?><tr><td><?=h($a['name'])?></td><td><?=h($a['type'])?></td><td><?=h($a['breed'])?></td><td><?=h($a['age'])?></td><td><?=h($a['gender'])?></td><td><?=h($a['adoption_status'])?></td><td class="text-nowrap"><a class="btn btn-sm btn-outline-primary" href="show.php?id=<?=$a['id']?>">View</a> <a class="btn btn-sm btn-outline-secondary" href="edit.php?id=<?=$a['id']?>">Edit</a>
<form class="d-inline" method="post" action="delete.php" onsubmit="return confirm('Delete this animal? Related care/foster/adoption records may also be deleted.');"><input type="hidden" name="csrf" value="<?=h(csrf_token())?>"><input type="hidden" name="id" value="<?=$a['id']?>"><button class="btn btn-sm btn-outline-danger">Delete</button></form></td></tr>
<?php endforeach; ?>
<?php if (!$animals): ?><tr><td colspan="7" class="text-center text-muted">No animals found.</td></tr><?php endif; ?>
</tbody></table></div>
<?php page_footer(); ?>
