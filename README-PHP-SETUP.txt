PAWCARE PHP + MYSQL STARTER (IMS566)
====================================

IMPORTANT
- This package keeps the original HTML/CSS/JS website and adds a PHP/MySQL backend starter.
- The new PHP login and Animal Management CRUD are working starter modules.
- Other original modules still use the old JavaScript/localStorage implementation and must be migrated before claiming the whole system is database-backed.
- Test with sample data only. Back up the database before deleting records.

REQUIREMENTS
- PHP 8.3+
- MySQL 8+
- Apache (XAMPP or equivalent)
- PHP PDO MySQL extension enabled

INSTALL
1. Extract the ZIP.
2. Copy the pawcare folder into C:\xampp\htdocs\ (Windows XAMPP).
3. Start Apache and MySQL in XAMPP.
4. Open http://localhost/phpmyadmin
5. Import database/pawcare_schema.sql
6. Edit config/database.php if your MySQL username/password differs.
7. Open http://localhost/pawcare/setup-admin.php
8. Create the first administrator account (password minimum 8 characters).
9. Log in at http://localhost/pawcare/login.php
10. Open Animal Management from the dashboard.

PHP VERSION CHECK
Create a temporary file version-check.php containing:
<?php echo PHP_VERSION; ?>
Open http://localhost/pawcare/version-check.php then DELETE the file.

WHAT IS INCLUDED
- PDO database connection
- Password hashing and password verification
- Session-based login/logout
- Role check (admin/staff)
- CSRF token validation on POST forms
- Animal list, search, detail, create, update and delete
- Responsive Bootstrap pages using the original stylesheet

NEXT DEVELOPMENT WORK
- Migrate care records, rescue reports, foster records, adoption applications, campaigns and donations to PHP/MySQL.
- Connect customer-facing forms to the database.
- Add PDF library/export (e.g. Dompdf) and test it.
- Review role permissions and validation for every module.
- Remove/replace localStorage data operations in assets/js/app.js as modules are migrated.
- Add tests and document actual screenshots/behaviour in the report.

DEMO ACCOUNT
No insecure default account is inserted. Create the first administrator through setup-admin.php.
After setup, remove or rename setup-admin.php as an extra precaution.
