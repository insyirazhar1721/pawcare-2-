# PAWCARE — Laravel 12 + SQL Database

PAWCARE is a Laravel 12 web application. This package is configured to run locally on Windows **without XAMPP, Laragon, Apache, or MySQL Server**. It uses SQLite, a real relational SQL database stored in `database/database.sqlite`.

## Easiest way to open PAWCARE (Windows)

1. Extract the complete ZIP folder to a normal location, for example `Desktop\PAWCARE` (do not open the ZIP without extracting it).
2. Make sure the computer has an internet connection for the one-time PHP runtime download.
3. Double-click **`RUN-PAWCARE.bat`**.
4. On the first run, the launcher downloads PHP 8.4, enables the required PHP extensions, creates the SQL database tables, and inserts the sample data. This setup happens once.
5. Chrome/your default browser opens **http://127.0.0.1:8000**. Keep the black command window open while using the system.
6. To stop PAWCARE, press **CTRL+C** in the black command window.

No XAMPP, MySQL service, Composer installation, or manual command-line steps are needed. The Laravel `vendor` dependencies are included in this ZIP.

> The launcher requires Windows PowerShell and an internet connection for the initial PHP download. If PHP cannot start, install the Microsoft Visual C++ 2015–2022 Redistributable (x64), then double-click the launcher again.

## Database files and tables

- **Local run:** `database/database.sqlite` — SQLite database created automatically by Laravel migrations.
- **MySQL submission/import:** `database/pawcare_db.sql` — SQL dump that creates `pawcare_db`, all database tables, indexes, foreign keys, and sample records. Import this file into MySQL/MariaDB if your lecturer requires MySQL.
- **Schema source:** `database/migrations/2026_01_01_000000_create_pawcare_tables.php` — Laravel migration used to create the same relational structure for SQLite or MySQL.

The database includes `users`, `animals`, `care_records`, `rescue_reports`, `foster_records`, `adoption_applications`, `donation_campaigns`, and `donations`, plus Laravel's `migrations` tracking table. Foreign keys, indexes, and delete rules are defined in the migration.

To rebuild the local SQLite database manually, delete `database/database.sqlite` and `.pawcare-installed`, then run `RUN-PAWCARE.bat`. **This deletes local records and restores the original demo data.**

## Demo login accounts

| Role | Username | Password |
|---|---|---|
| Administrator | `admin` | `0000` |
| Staff | `staff` | `1111` |
| Customer | `customer` | `1234` |

Change demo passwords before any public/production deployment. This is an academic demonstration system; donation submissions record demo data and do not process real payments.

## Main modules

- User authentication and role-based access (admin, staff, customer)
- Animal records and adoption browsing/applications
- Rescue reports
- Foster records
- Animal care records
- Donation campaigns and donations
- Search/filter, CRUD management, dashboard statistics and PDF export
- Read-only API endpoints: `/api/animals`, `/api/animals/{id}`, `/api/care-records`, `/api/monthly-stats`

## Framework and academic guideline alignment

**IMS560 database project:** relational SQL database, normalised entities, foreign-key relationships, indexes, authentication with multiple roles, CRUD, validation/error handling, and optional search/reporting/API functions.

**IMS566 web development project:** Laravel back-end framework, Bootstrap responsive UI, login/logout, create/list/detail/update/delete workflows, search/filter, PDF export, responsive navigation, source code and database scripts. The project report should include the ERD, requirements, screenshots, CRUD workflow, team contributions and user manual as required by the assignment.

## Developer commands (optional)

From the extracted project folder, use the bundled PHP executable:

```bat
runtime\php.exe artisan route:list
runtime\php.exe artisan migrate:status
runtime\php.exe artisan test
```

The public web root is `public/`. Do not expose the project root or `.env` on a public server.
