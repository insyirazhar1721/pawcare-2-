<?php
require __DIR__.'/../includes/functions.php'; require __DIR__.'/../config/database.php'; require_role(['admin','staff']);
page_header('Add animal'); ?><h1 class="h2 mb-3">Add animal</h1><?php require __DIR__.'/form.php'; animal_form([], 'store.php', 'Save animal'); page_footer(); ?>
