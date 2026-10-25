-- ==========================================================
-- Digital Saathi — Relational Database Schema (MySQL Compatible)
-- Digital Literacy & Academic Support Cell (DLASC) Community Project
-- ==========================================================

CREATE DATABASE IF NOT EXISTS digital_saathi_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE digital_saathi_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    roll_no VARCHAR(50) NOT NULL UNIQUE,
    course VARCHAR(100) NOT NULL,
    year VARCHAR(30) NOT NULL DEFAULT '1st Year',
    language VARCHAR(10) NOT NULL DEFAULT 'en',
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'volunteer', 'admin') NOT NULL DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_roll (roll_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Modules (Learning Guides) Table
CREATE TABLE IF NOT EXISTS modules (
    module_id VARCHAR(50) PRIMARY KEY,
    slug VARCHAR(100) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(80) NOT NULL,
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
    read_time INT DEFAULT 5,
    language VARCHAR(10) DEFAULT 'en',
    content_link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_module_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Student Progress Tracking Table
CREATE TABLE IF NOT EXISTS progress (
    progress_id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    module_id VARCHAR(50) NOT NULL,
    status ENUM('not_started', 'in_progress', 'completed') DEFAULT 'completed',
    completion_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (module_id) REFERENCES modules(module_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_module (user_id, module_id),
    INDEX idx_progress_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Quiz Results Table
CREATE TABLE IF NOT EXISTS quiz_results (
    result_id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    category_id VARCHAR(50) NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    percentage INT NOT NULL,
    attempt INT DEFAULT 1,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_quiz_user (user_id),
    INDEX idx_quiz_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Help Desk Requests Table
CREATE TABLE IF NOT EXISTS help_requests (
    req_id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50),
    student_name VARCHAR(120) NOT NULL,
    roll_no VARCHAR(50) NOT NULL,
    course VARCHAR(100),
    topic ENUM('LMS', 'Forms', 'Library', 'Coding', 'Digital Safety', 'Other') NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('Pending', 'In Progress', 'Resolved') DEFAULT 'Pending',
    assigned_volunteer_id VARCHAR(50),
    assigned_to VARCHAR(120),
    response_note TEXT,
    attachment_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_help_status (status),
    INDEX idx_help_topic (topic)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Student Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
    feedback_id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50),
    student_name VARCHAR(120),
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    category VARCHAR(50) DEFAULT 'General Experience',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Workshops & Announcements Table
CREATE TABLE IF NOT EXISTS workshops (
    workshop_id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(80) NOT NULL,
    date_str VARCHAR(50) NOT NULL,
    time_str VARCHAR(50) NOT NULL,
    venue VARCHAR(150) NOT NULL,
    mode VARCHAR(50) DEFAULT 'Hybrid',
    seats_available INT DEFAULT 50,
    total_seats INT DEFAULT 100,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS workshop_registrations (
    reg_id VARCHAR(50) PRIMARY KEY,
    workshop_id VARCHAR(50) NOT NULL,
    user_id VARCHAR(50) NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (workshop_id) REFERENCES workshops(workshop_id) ON DELETE CASCADE,
    UNIQUE KEY unique_workshop_user (workshop_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Sample Demo Volunteer & Student (Passwords: 'Saathi@2026' hashed with bcrypt)
-- Password for demonstration: 'Saathi@2026'
INSERT INTO users (user_id, name, roll_no, course, year, language, email, password_hash, role)
VALUES 
('usr_student_01', 'Amanpreet Singh', '2026/BCA/042', 'BCA', '1st Year', 'hi', 'amanpreet.bca@collegemail.edu.in', '$2a$10$tZg44x/yJk2vKx9q16v0x.V0tq1R0.UomxJ7E.l2WqP9qY17GkZz6', 'student'),
('usr_vol_02', 'Dr. Rahul Sharma', 'DLASC/VOL/2026/09', 'DLASC Volunteer Lead', '3rd Year B.Tech', 'en', 'rahul.volunteer@dlasc-saathi.edu.in', '$2a$10$tZg44x/yJk2vKx9q16v0x.V0tq1R0.UomxJ7E.l2WqP9qY17GkZz6', 'volunteer')
ON DUPLICATE KEY UPDATE name=VALUES(name);
