-- VIT Clubs Database Schema

CREATE DATABASE IF NOT EXISTS vit_clubs CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vit_clubs;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    prn VARCHAR(20) NOT NULL UNIQUE,
    division VARCHAR(10) NOT NULL,
    branch VARCHAR(100) NOT NULL,
    year VARCHAR(20) NOT NULL,
    is_admin TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Clubs table (stores club info, though clubs are hardcoded in frontend)
CREATE TABLE IF NOT EXISTS clubs (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Registrations table
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    club_id VARCHAR(50) NOT NULL,
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (user_id, club_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default clubs
INSERT INTO clubs (id, name, category) VALUES
('epec', 'EPEC', 'Cultural'),
('gdsc', 'GDSC VIT', 'Technical'),
('antariksh', 'Antariksh', 'Astronomy'),
('sports', 'Sports Club', 'Sports'),
('zephyr', 'Zephyr', 'Cultural'),
('trf', 'The Robotics Forum', 'Technical'),
('veloce', 'Veloce Racing', 'Automotive'),
('vishwaforum', 'Vishwa Forum', 'Cultural')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Insert default admin user (password: admin123)
-- In production, use proper password hashing
INSERT INTO users (name, email, password, prn, division, branch, year, is_admin) VALUES
('Admin User', 'admin@vit.edu', '$2y$10$YourHashedPasswordHere', 'ADMIN001', 'A', 'Computer Engineering', 'Fourth Year', 1)
ON DUPLICATE KEY UPDATE email = email;
