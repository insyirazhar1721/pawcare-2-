<?php
function animal_form(array $a, string $action, string $button): void {
?>
<form method="post" action="<?=h($action)?>">
<input type="hidden" name="csrf" value="<?=h(csrf_token())?>">
<?php if (!empty($a['id'])): ?><input type="hidden" name="id" value="<?=(int)$a['id']?>"><?php endif; ?>
<div class="row g-3">
<div class="col-md-6"><label class="form-label">Name</label><input class="form-control" name="name" maxlength="100" required value="<?=h($a['name']??'')?>"></div>
<div class="col-md-6"><label class="form-label">Type</label><select class="form-select" name="type"><?php foreach(['Dog','Cat','Rabbit','Other'] as $v): ?><option <?=$v===($a['type']??'Dog')?'selected':''?>><?=h($v)?></option><?php endforeach; ?></select></div>
<div class="col-md-6"><label class="form-label">Breed</label><input class="form-control" name="breed" required value="<?=h($a['breed']??'')?>"></div>
<div class="col-md-6"><label class="form-label">Age</label><input class="form-control" name="age" required value="<?=h($a['age']??'')?>"></div>
<div class="col-md-6"><label class="form-label">Gender</label><select class="form-select" name="gender"><?php foreach(['Male','Female'] as $v): ?><option <?=$v===($a['gender']??'Male')?'selected':''?>><?=$v?></option><?php endforeach; ?></select></div>
<div class="col-md-6"><label class="form-label">Weight</label><input class="form-control" name="weight" value="<?=h($a['weight']??'')?>"></div>
<div class="col-md-6"><label class="form-label">Health status</label><input class="form-control" name="health_status" value="<?=h($a['health_status']??'Healthy')?>"></div>
<div class="col-md-6"><label class="form-label">Adoption status</label><select class="form-select" name="adoption_status"><?php foreach(['Available','Under Treatment','Fostered','Adopted'] as $v): ?><option <?=$v===($a['adoption_status']??'Available')?'selected':''?>><?=h($v)?></option><?php endforeach; ?></select></div>
<div class="col-md-6"><label class="form-label">Vaccinated</label><select class="form-select" name="vaccinated"><?php foreach(['Yes','Partial','No'] as $v): ?><option <?=$v===($a['vaccinated']??'No')?'selected':''?>><?=$v?></option><?php endforeach; ?></select></div>
<div class="col-md-6"><label class="form-label">Rescue date</label><input type="date" class="form-control" name="rescue_date" value="<?=h($a['rescue_date']??'')?>"></div>
<div class="col-12"><label class="form-label">Description</label><textarea class="form-control" rows="3" name="description"><?=h($a['description']??'')?></textarea></div>
<div class="col-12"><label class="form-label">Rescue background</label><textarea class="form-control" rows="3" name="rescue_background"><?=h($a['rescue_background']??'')?></textarea></div>
</div><div class="mt-4"><button class="btn btn-success"><?=$button?></button> <a class="btn btn-secondary" href="index.php">Cancel</a></div>
</form>
<?php } ?>
