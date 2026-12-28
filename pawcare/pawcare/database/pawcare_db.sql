-- MariaDB dump 10.19  Distrib 10.11.14-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: pawcare_db
-- ------------------------------------------------------
-- Server version	10.11.14-MariaDB-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `pawcare_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `pawcare_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;

USE `pawcare_db`;

--
-- Table structure for table `adoption_applications`
--

DROP TABLE IF EXISTS `adoption_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `adoption_applications` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `animal_id` bigint(20) unsigned NOT NULL,
  `applicant_name` varchar(100) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `email` varchar(120) NOT NULL,
  `reason` text NOT NULL,
  `experience` text NOT NULL,
  `living_situation` varchar(100) NOT NULL,
  `additional_info` text DEFAULT NULL,
  `status` enum('Pending','Under Review','Approved','Rejected') NOT NULL DEFAULT 'Pending',
  `applied_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `adoption_applications_user_id_foreign` (`user_id`),
  KEY `adoption_applications_animal_id_foreign` (`animal_id`),
  KEY `adoption_applications_status_index` (`status`),
  CONSTRAINT `adoption_applications_animal_id_foreign` FOREIGN KEY (`animal_id`) REFERENCES `animals` (`id`) ON DELETE CASCADE,
  CONSTRAINT `adoption_applications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `adoption_applications`
--

LOCK TABLES `adoption_applications` WRITE;
/*!40000 ALTER TABLE `adoption_applications` DISABLE KEYS */;
INSERT INTO `adoption_applications` VALUES
(1,3,2,'Customer','011-1112222','customer@mail.com','Want an active companion for morning jogs.','Had a family dog for 8 years.','Landed house','Aware of Max chicken allergy.','Pending','2026-12-02','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,3,7,'Customer','011-1112222','customer@mail.com','Looking for a gentle indoor dog.','Experienced pet owner.','Landed house','','Approved','2026-08-15','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `adoption_applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `animals`
--

DROP TABLE IF EXISTS `animals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `animals` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `type` enum('Dog','Cat','Rabbit','Other') NOT NULL,
  `breed` varchar(100) NOT NULL,
  `age` varchar(50) NOT NULL,
  `gender` enum('Male','Female') NOT NULL,
  `weight` varchar(30) DEFAULT NULL,
  `health_status` varchar(50) NOT NULL DEFAULT 'Healthy',
  `adoption_status` enum('Available','Under Treatment','Fostered','Adopted') NOT NULL DEFAULT 'Available',
  `vaccinated` enum('Yes','Partial','No') NOT NULL DEFAULT 'No',
  `vaccine_date` date DEFAULT NULL,
  `vaccine_type` varchar(120) DEFAULT NULL,
  `allergies` varchar(255) DEFAULT NULL,
  `medical_conditions` varchar(255) DEFAULT NULL,
  `neutered` enum('Yes','No') NOT NULL DEFAULT 'No',
  `rescue_date` date DEFAULT NULL,
  `adopt_date` date DEFAULT NULL,
  `photo_path` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `rescue_background` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `animals_type_index` (`type`),
  KEY `animals_adoption_status_index` (`adoption_status`),
  KEY `animals_rescue_date_index` (`rescue_date`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `animals`
--

LOCK TABLES `animals` WRITE;
/*!40000 ALTER TABLE `animals` DISABLE KEYS */;
INSERT INTO `animals` VALUES
(1,'Luna','Cat','Domestic Shorthair','1 year','Female','3.8 kg','Healthy','Available','Yes','2026-08-14','FVRCP + Rabies','None','None','Yes','2026-07-05',NULL,NULL,'Gentle and playful, loves window naps and laser toys.','Found under a parked car in Subang Jaya during heavy rain.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,'Max','Dog','Mixed Breed','2 years','Male','16.5 kg','Vaccinated','Available','Yes','2026-09-02','DHPPiL + Rabies','Chicken protein','None','Yes','2026-07-18',NULL,NULL,'Loyal, energetic and great with kids. Knows basic commands.','Rescued from a busy roadside near USJ 10.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,'Mochi','Cat','Persian Mix','3 years','Female','4.2 kg','Healthy','Available','Yes','2026-08-20','FVRCP','Dust sensitivity','Mild Asthma (controlled)','Yes','2026-08-01',NULL,NULL,'Calm lap cat who loves gentle brushing and quiet rooms.','Surrendered by a family moving overseas.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(4,'Rocky','Dog','Kampung Dog','4 years','Male','18.0 kg','Recovering','Under Treatment','Partial','2026-10-10','DHPPiL (1st Dose)','None','Recovering hind leg fracture','Yes','2026-09-12',NULL,NULL,'Brave and affectionate boy currently undergoing weekly physiotherapy.','Hit by a motorbike; rescued and treated by PAWCARE vet.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(5,'Bella','Dog','Golden Mix','6 months','Female','11.2 kg','Healthy','Available','Yes','2026-10-05','DHPPiL Puppy Booster','None','None','No','2026-08-22',NULL,NULL,'Curious, friendly puppy who loves belly rubs.','Born at the shelter after mother was rescued.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(6,'Oyen','Cat','Orange Tabby','2 years','Male','4.9 kg','Healthy','Fostered','Yes','2026-09-15','FVRCP + Rabies','Seafood','None','Yes','2026-08-10',NULL,NULL,'Sweet, vocal orange boy who follows staff everywhere.','Found malnourished near a morning market.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(7,'Coco','Dog','Poodle Mix','5 years','Female','6.4 kg','Healthy','Adopted','Yes','2026-07-11','DHPPiL + Rabies','None','Partial Deafness (left ear)','Yes','2026-06-03','2026-08-19',NULL,'Already in a loving home; responds well to hand signals.','Surrendered by previous owner.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(8,'Snowy','Cat','White Domestic','8 months','Female','3.4 kg','Healthy','Available','Yes','2026-10-18','FVRCP','None','Congenital Deafness (both ears)','Yes','2026-09-04',NULL,NULL,'Shy at first, then very cuddly. Needs an indoor-only home due to deafness.','Found alone inside a storm drain.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(9,'Biscuit','Rabbit','Holland Lop','1 year','Female','1.8 kg','Healthy','Available','Yes','2026-09-25','RHDV2 Vaccine','None','None','Yes','2026-08-14',NULL,NULL,'Soft, floppy-eared and gentle; enjoys timothy hay.','Abandoned in a cardboard box outside a clinic.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(10,'Clover','Rabbit','Netherland Dwarf','8 months','Female','1.1 kg','Healthy','Available','No',NULL,'Scheduled next month','Cedar shavings','None','No','2026-09-19',NULL,NULL,'Tiny, curious and loves fresh leafy greens.','Surrendered by a student.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(11,'Thumper','Rabbit','Mini Rex','2 years','Male','2.1 kg','Vaccinated','Available','Yes','2026-08-30','RHDV2 Vaccine','None','None','Yes','2026-07-25',NULL,NULL,'Calm with velvet-soft fur; litter-trained.','Found wandering in a neighbourhood park.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(12,'Pepper','Rabbit','Lionhead','1 year','Male','1.7 kg','Healthy','Available','Yes','2026-10-01','RHDV2 Vaccine','None','None','Yes','2026-09-08',NULL,NULL,'Fluffy mane and playful personality.','Rescued from a closed pet shop.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(13,'Hazel','Rabbit','Flemish Mix','3 years','Female','3.9 kg','Recovering','Under Treatment','No',NULL,'Pending dental recovery','None','Mild malocclusion (dental)','Yes','2026-10-02',NULL,NULL,'Gentle giant recovering well after a dental trim.','Rescued from neglect.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(14,'Simba','Cat','Ginger Domestic','4 months','Male','2.0 kg','Healthy','Available','Yes','2026-11-01','FVRCP (1st Dose)','None','None','No','2026-10-11',NULL,NULL,'Energetic kitten who loves chasing feather wands.','Found with his siblings near a school.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(15,'Daisy','Dog','Beagle Mix','3 years','Female','13.5 kg','Healthy','Adopted','Yes','2026-08-05','DHPPiL + Rabies','Grain / Wheat','None','Yes','2026-07-02','2026-09-24',NULL,'Sweet girl who loves sniff walks; happily adopted.','Stray from a housing area.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(16,'Shadow','Cat','Black Domestic','5 years','Male','5.1 kg','Healthy','Adopted','Yes','2026-09-10','FVRCP + Rabies','None','Mild Asthma','Yes','2026-08-12','2026-10-28',NULL,'Quiet and affectionate senior cat in a calm home.','Surrendered; owner relocating.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(17,'Buddy','Dog','Labrador Mix','1 year','Male','21.0 kg','Vaccinated','Available','Yes','2026-10-14','DHPPiL + Rabies','None','None','Yes','2026-09-21',NULL,NULL,'Playful and loves water puddles.','Rescued from a construction site.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(18,'Mimi','Cat','Calico','2 years','Female','3.9 kg','Healthy','Fostered','Yes','2026-10-22','FVRCP','None','None','Yes','2026-09-29',NULL,NULL,'Chatty tri-colour cat currently in foster socialization.','Found injured, now fully healed.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(19,'Nibbles','Rabbit','Dutch','6 months','Male','1.5 kg','Healthy','Available','No',NULL,'Scheduled','None','None','No','2026-11-03',NULL,NULL,'Bold and sociable young rabbit.','Found in a community garden.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(20,'Ginger','Dog','Corgi Mix','4 years','Female','12.0 kg','Healthy','Adopted','Yes','2026-10-08','DHPPiL + Rabies','None','None','Yes','2026-09-15','2026-11-18',NULL,'Cheerful, short legs, big heart. Adopted by a family in PJ.','Surrendered by a senior owner.','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `animals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `care_records`
--

DROP TABLE IF EXISTS `care_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `care_records` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `animal_id` bigint(20) unsigned NOT NULL,
  `record_type` enum('Vaccination','Health Check','Treatment','Deworming','Surgery') NOT NULL,
  `title` varchar(150) NOT NULL,
  `care_date` date NOT NULL,
  `next_due` date DEFAULT NULL,
  `vet_staff` varchar(100) NOT NULL,
  `notes` text DEFAULT NULL,
  `status` enum('Completed','Ongoing','Scheduled') NOT NULL DEFAULT 'Completed',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `care_records_animal_id_foreign` (`animal_id`),
  KEY `care_records_care_date_index` (`care_date`),
  CONSTRAINT `care_records_animal_id_foreign` FOREIGN KEY (`animal_id`) REFERENCES `animals` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `care_records`
--

LOCK TABLES `care_records` WRITE;
/*!40000 ALTER TABLE `care_records` DISABLE KEYS */;
INSERT INTO `care_records` VALUES
(1,1,'Vaccination','FVRCP & Rabies Annual Shot','2026-08-14','2027-08-14','Dr. Amirul (PAWCARE Vet)','No adverse reaction. Deworming tablet also administered.','Completed','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,2,'Vaccination','DHPPiL + Rabies Booster','2026-09-02','2027-09-02','Dr. Amirul (PAWCARE Vet)','Advised hypoallergenic diet due to chicken allergy.','Completed','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,3,'Health Check','Asthma & Respiratory Review','2026-10-12','2027-01-12','Dr. Kavitha','Lungs clear. Keep away from dusty litter.','Completed','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(4,4,'Treatment','Hind Leg Cast & Physiotherapy','2026-11-20','2026-12-15','Dr. Amirul (PAWCARE Vet)','Bone healing well; light daily walk prescribed.','Ongoing','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(5,8,'Health Check','BAER Hearing & Wellness Exam','2026-10-18','2027-04-18','Dr. Kavitha','Confirmed bilateral deafness; otherwise 100% healthy.','Completed','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(6,10,'Vaccination','First RHDV2 Rabbit Vaccination','2026-12-20','2027-12-20','Dr. Kavitha','Scheduled vaccination appointment.','Scheduled','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(7,13,'Treatment','Dental Trim & Recovery Check','2026-11-28','2026-12-18','Dr. Kavitha','Eating hay normally again; follow-up weight check.','Ongoing','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `care_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `donation_campaigns`
--

DROP TABLE IF EXISTS `donation_campaigns`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `donation_campaigns` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `target_amount` decimal(10,2) NOT NULL,
  `raised_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` enum('Active','Closed') NOT NULL DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donation_campaigns`
--

LOCK TABLES `donation_campaigns` WRITE;
/*!40000 ALTER TABLE `donation_campaigns` DISABLE KEYS */;
INSERT INTO `donation_campaigns` VALUES
(1,'Emergency Animal Medical Fund','Surgery, vaccinations, medication and emergency vet care.',8000.00,3200.00,'Active','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,'Food for Rescued Animals','Monthly nutritious food & hypoallergenic supplies for the shelter.',6000.00,2400.00,'Active','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,'Shelter Improvement Fund','Repairs, kennels, rabbit enclosures and a quiet cat room.',5000.00,1500.00,'Active','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `donation_campaigns` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `donations`
--

DROP TABLE IF EXISTS `donations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `donations` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `campaign_id` bigint(20) unsigned NOT NULL,
  `donor_name` varchar(100) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(80) NOT NULL,
  `reference_no` varchar(50) NOT NULL,
  `donation_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `donations_reference_no_unique` (`reference_no`),
  KEY `donations_campaign_id_foreign` (`campaign_id`),
  KEY `donations_donation_date_index` (`donation_date`),
  CONSTRAINT `donations_campaign_id_foreign` FOREIGN KEY (`campaign_id`) REFERENCES `donation_campaigns` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donations`
--

LOCK TABLES `donations` WRITE;
/*!40000 ALTER TABLE `donations` DISABLE KEYS */;
INSERT INTO `donations` VALUES
(1,1,'Aina',1000.00,'FPX – Maybank','PC-DEMO0001','2026-07-14','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,1,'Hafiz',800.00,'FPX – Bank Islam','PC-DEMO0002','2026-08-09','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,1,'Wei Ling',700.00,'FPX – RHB','PC-DEMO0003','2026-09-21','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(4,1,'Anonymous',700.00,'Touch \'n Go eWallet','PC-DEMO0004','2026-11-11','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(5,2,'Raj',1200.00,'FPX – Maybank','PC-DEMO0005','2026-08-25','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(6,2,'Siti',600.00,'FPX – Bank Islam','PC-DEMO0006','2026-10-04','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(7,2,'Farid',600.00,'FPX – RHB','PC-DEMO0007','2026-11-19','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(8,3,'Mei',500.00,'Touch \'n Go eWallet','PC-DEMO0008','2026-09-12','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(9,3,'Anonymous',500.00,'FPX – Maybank','PC-DEMO0009','2026-10-27','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(10,3,'Danish',500.00,'FPX – Bank Islam','PC-DEMO0010','2026-12-03','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `donations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `foster_records`
--

DROP TABLE IF EXISTS `foster_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `foster_records` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `animal_id` bigint(20) unsigned NOT NULL,
  `caregiver` varchar(100) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `status` enum('Active','Completed') NOT NULL DEFAULT 'Active',
  `health_notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `foster_records_animal_id_foreign` (`animal_id`),
  CONSTRAINT `foster_records_animal_id_foreign` FOREIGN KEY (`animal_id`) REFERENCES `animals` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `foster_records`
--

LOCK TABLES `foster_records` WRITE;
/*!40000 ALTER TABLE `foster_records` DISABLE KEYS */;
INSERT INTO `foster_records` VALUES
(1,4,'Staff Team A','2026-11-20',NULL,'Active','Leg cast, weekly vet check-up.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,6,'Staff Team B','2026-11-28',NULL,'Active','Healthy, being socialised on seafood-free diet.','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,18,'Staff Team A','2026-11-15',NULL,'Active','Fully healed, ready for adoption listing soon.','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `foster_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES
(1,'2026_01_01_000000_create_pawcare_tables',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rescue_reports`
--

DROP TABLE IF EXISTS `rescue_reports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `rescue_reports` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `reporter_name` varchar(100) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `animal_type` varchar(50) NOT NULL,
  `animal_condition` varchar(50) NOT NULL,
  `location` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `photo_path` varchar(255) DEFAULT NULL,
  `status` enum('Pending','Investigating','Rescued','Closed') NOT NULL DEFAULT 'Pending',
  `report_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `rescue_reports_user_id_foreign` (`user_id`),
  KEY `rescue_reports_status_index` (`status`),
  CONSTRAINT `rescue_reports_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rescue_reports`
--

LOCK TABLES `rescue_reports` WRITE;
/*!40000 ALTER TABLE `rescue_reports` DISABLE KEYS */;
INSERT INTO `rescue_reports` VALUES
(1,NULL,'Aisyah','012-3456789','Dog','Injured','Jalan SS15, Subang Jaya','Limping dog near shops.',NULL,'Pending','2026-11-25','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,NULL,'Daniel','019-8765432','Cat','Malnourished','Kampung Baru Subang','Thin stray cat near stalls.',NULL,'Investigating','2026-12-01','2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,NULL,'Farah','013-4455667','Rabbit','Healthy','USJ 11 Park','Domesticated rabbit left near bench.',NULL,'Rescued','2026-11-03','2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `rescue_reports` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','staff','customer') NOT NULL DEFAULT 'customer',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'Admin','admin','$2y$12$w0k/kV7tbkHGawD4u/VTaetivNqifgRT1sejw3FkuNruJLx0z1SRm','admin',NULL,'2026-12-22 20:54:58','2026-12-22 20:54:58'),
(2,'Staff','staff','$2y$12$FCkezlxHvJINeWY07TGzQOxOhEtM66L1iullVSeOpvv/NYd9Aptsa','staff',NULL,'2026-12-22 20:54:58','2026-12-22 20:54:58'),
(3,'Customer','customer','$2y$12$xOX8tT7gRShiy.3KqM6C0e0fA5viiVPsMjo/6Rw9X00G91g08kjjO','customer',NULL,'2026-12-22 20:54:58','2026-12-22 20:54:58');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-22 12:54:58
