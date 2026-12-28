PAWCARE – Animal Rescue, Care Records, Foster Care and Adoption Management System (IMS566 & IMS560)
=====================================================================================================
DEMO LOGINS:
- Admin:    admin / 0000
- Staff:    staff / 1111
- Customer: customer / 1234

NEW FEATURES ADDED:
1. Detailed Animal Health & Medical Profiles:
   - Vaccination status (Yes / Partial / No), Vaccination Date, Vaccine Type, Neutered status, Weight, Allergies, Medical Conditions (e.g., Deafness, Asthma, or "None" if none), Rescue Date, Adoption Date, and Rescue Background.
2. Care & Medical Records Module (care_records):
   - Accessible by Admin (full CRUD), Staff (full CRUD), Customer (Dashboard view + search), and Public (Animal Details & Foster/Care page).
3. Admin Animal Form Upgrades:
   - Replaced Photo URL text input with "Choose File" image upload + live preview.
   - Added full Rescue Background textarea and medical selection dropdowns/inputs.
4. Data Visualization (Chart.js):
   - Homepage: Monthly Rescues vs. Adoptions bar chart + Campaign Donations doughnut chart alongside summary stat cards.
   - Donation Page: Campaign Progress bar chart + Payment Method distribution pie chart.
   - Admin/Staff Dashboard: Monthly Rescue & Adoption trend line chart + Campaign Donations bar chart.
5. Search, Filtering & Export to PDF:
   - Multi-criteria search & filter (Species, Gender, Vaccination Status, Adoption Status) + Print/Save as PDF export.
6. REST API & Cloud Database Schema (IMS560):
   - Included `database/pawcare_schema.sql` (normalized tables + indexes) and `api/pawcare-api.json` + Admin REST API preview tab.
