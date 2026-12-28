<?php
require __DIR__.'/includes/functions.php';
header('Location: '.(!empty($_SESSION['user']) ? 'dashboard.php' : 'login.php'));
exit;
