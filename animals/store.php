<?php
require __DIR__.'/../includes/functions.php'; require __DIR__.'/../config/database.php'; require_role(['admin','staff']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.php'); exit; } verify_csrf();
$name=trim($_POST['name']??''); $breed=trim($_POST['breed']??''); $age=trim($_POST['age']??'');
if ($name==='' || $breed==='' || $age==='') { exit('Name, breed and age are required.'); }
$sql="INSERT INTO animals (name,type,breed,age,gender,weight,health_status,adoption_status,vaccinated,rescue_date,description,rescue_background) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)";
$stmt=$pdo->prepare($sql);
$stmt->execute([$name,$_POST['type'], $breed,$age,$_POST['gender'],$_POST['weight']?:null,$_POST['health_status'],$_POST['adoption_status'],$_POST['vaccinated'],$_POST['rescue_date']?:null,$_POST['description'],$_POST['rescue_background']]);
header('Location: index.php?created=1'); exit;
