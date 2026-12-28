-- PAWCARE Relational Database Schema (MySQL 8.0+ / Cloud SQL Ready)
-- Courses: IMS566 & IMS560

CREATE DATABASE IF NOT EXISTS pawcare_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pawcare_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff', 'customer') NOT NULL DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE animals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type ENUM('Dog', 'Cat', 'Rabbit', 'Other') NOT NULL,
    breed VARCHAR(100) NOT NULL,
    age VARCHAR(50) NOT NULL,
    gender ENUM('Male', 'Female') NOT NULL,
    weight VARCHAR(30) DEFAULT NULL,
    health_status VARCHAR(50) NOT NULL DEFAULT 'Healthy',
    adoption_status ENUM('Available', 'Under Treatment', 'Fostered', 'Adopted') NOT NULL DEFAULT 'Available',
    vaccinated ENUM('Yes', 'Partial', 'No') NOT NULL DEFAULT 'No',
    vaccine_date DATE NULL,
    vaccine_type VARCHAR(120) DEFAULT 'None',
    allergies VARCHAR(255) DEFAULT 'None',
    medical_conditions VARCHAR(255) DEFAULT 'None',
    neutered ENUM('Yes', 'No') DEFAULT 'No',
    rescue_date DATE NULL,
    adopt_date DATE NULL,
    photo_path VARCHAR(255) DEFAULT NULL,
    description TEXT,
    rescue_background TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_animal_status (adoption_status),
    INDEX idx_animal_type (type),
    INDEX idx_rescue_date (rescue_date)
);

CREATE TABLE care_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT NOT NULL,
    record_type ENUM('Vaccination', 'Health Check', 'Treatment', 'Deworming', 'Surgery') NOT NULL,
    title VARCHAR(150) NOT NULL,
    care_date DATE NOT NULL,
    next_due DATE NULL,
    vet_staff VARCHAR(100) NOT NULL,
    notes TEXT,
    status ENUM('Completed', 'Ongoing', 'Scheduled') NOT NULL DEFAULT 'Completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE CASCADE,
    INDEX idx_care_animal (animal_id),
    INDEX idx_care_date (care_date)
);

CREATE TABLE rescue_reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    reporter_name VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    animal_type VARCHAR(50) NOT NULL,
    animal_condition VARCHAR(50) NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    photo_path VARCHAR(255) DEFAULT NULL,
    status ENUM('Pending', 'Investigating', 'Rescued', 'Closed') DEFAULT 'Pending',
    report_date DATE NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE foster_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT NOT NULL,
    caregiver VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NULL,
    status ENUM('Active', 'Completed') DEFAULT 'Active',
    health_notes TEXT,
    FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE CASCADE
);

CREATE TABLE adoption_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    animal_id INT NOT NULL,
    applicant_name VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(120) NOT NULL,
    reason TEXT NOT NULL,
    experience TEXT NOT NULL,
    living_situation VARCHAR(100) NOT NULL,
    additional_info TEXT,
    status ENUM('Pending', 'Under Review', 'Approved', 'Rejected') DEFAULT 'Pending',
    applied_date DATE NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE CASCADE
);

CREATE TABLE donation_campaigns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    target_amount DECIMAL(10,2) NOT NULL,
    raised_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    status ENUM('Active', 'Closed') DEFAULT 'Active'
);

CREATE TABLE donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    campaign_id INT NOT NULL,
    donor_name VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(80) NOT NULL,
    reference_no VARCHAR(50) NOT NULL UNIQUE,
    donation_date DATE NOT NULL,
    FOREIGN KEY (campaign_id) REFERENCES donation_campaigns(id) ON DELETE CASCADE,
    INDEX idx_donation_date (donation_date)
);
