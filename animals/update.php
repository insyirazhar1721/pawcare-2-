<?php
require __DIR__.'/../includes/functions.php'; require __DIR__.'/../config/database.php'; require_role(['admin','staff']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.php'); exit; } verify_csrf();
$id=(int)($_POST['id']??0);
$sql="UPDATE animals SET name=?,type=?,breed=?,age=?,gender=?,weight=?,health_status=?,adoption_status=?,vaccinated=?,rescue_date=?,description=?,rescue_background=? WHERE id=?";
$stmt=$pdo->prepare($sql);
$stmt->execute([trim($_POST['name']??''),$_POST['type'],trim($_POST['breed']??''),trim($_POST['age']??''),$_POST['gender'],$_POST['weight']?:null,$_POST['health_status'],$_POST['adoption_status'],$_POST['vaccinated'],$_POST['rescue_date']?:null,$_POST['description'],$_POST['rescue_background'],$id]);
header('Location: show.php?id='.$id); exit;
