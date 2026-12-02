-- HQX Global Admin CMS - Hostinger MySQL Schema
-- Import this file into your Hostinger MySQL database via phpMyAdmin.

SET NAMES utf8mb4;
SET time_zone = '+05:30';

CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL DEFAULT 'HQX Administrator',
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('super_admin', 'editor') NOT NULL DEFAULT 'super_admin',
  `last_login` DATETIME NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `admin_sessions` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `token` VARCHAR(128) NOT NULL,
  `expires_at` DATETIME NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_session_token` (`token`),
  KEY `idx_session_user` (`user_id`),
  CONSTRAINT `fk_session_user` FOREIGN KEY (`user_id`) REFERENCES `admin_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `contact_phone` VARCHAR(60) NOT NULL DEFAULT '+91 97001 00800',
  `contact_email` VARCHAR(190) NOT NULL DEFAULT 'connect@hqxglobal.com',
  `office_address` VARCHAR(255) NOT NULL DEFAULT 'Mumbai, India • Global Advisory',
  `whatsapp_number` VARCHAR(60) NOT NULL DEFAULT '+919700100800',
  `website_url` VARCHAR(255) NOT NULL DEFAULT 'https://hqxglobal.com',
  `social_x` VARCHAR(255) NOT NULL DEFAULT 'https://x.com/MannyAnchan',
  `social_linkedin` VARCHAR(255) NOT NULL DEFAULT 'https://www.linkedin.com/in/manojsanchan/',
  `social_youtube` VARCHAR(255) NOT NULL DEFAULT 'https://www.youtube.com/@happpinesssamurai1036',
  `social_instagram` VARCHAR(255) NOT NULL DEFAULT 'https://www.instagram.com/happinesssamurai/',
  `social_spotify` VARCHAR(255) NOT NULL DEFAULT 'https://open.spotify.com/artist/5xj8kbYV5WOiXe7lF9Dr1g',
  `footer_quote` VARCHAR(255) NOT NULL DEFAULT 'Feel Better. Work Better. Live Better.',
  `footer_author` VARCHAR(120) NOT NULL DEFAULT 'Manny Anchan',
  `extra_json` JSON NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `page_heroes` (
  `page_slug` VARCHAR(80) NOT NULL,
  `page_label` VARCHAR(120) NOT NULL,
  `eyebrow` VARCHAR(160) NOT NULL DEFAULT '',
  `title` VARCHAR(255) NOT NULL,
  `highlight` VARCHAR(255) NOT NULL DEFAULT '',
  `subtitle` TEXT NULL,
  `cta_primary_label` VARCHAR(100) NOT NULL DEFAULT '',
  `cta_primary_link` VARCHAR(255) NOT NULL DEFAULT '',
  `cta_secondary_label` VARCHAR(100) NOT NULL DEFAULT '',
  `cta_secondary_link` VARCHAR(255) NOT NULL DEFAULT '',
  `media_url` VARCHAR(500) NOT NULL DEFAULT '',
  `media_type` ENUM('image', 'video', 'canvas') NOT NULL DEFAULT 'image',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`page_slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `page_contents` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `page_slug` VARCHAR(80) NOT NULL,
  `section_key` VARCHAR(100) NOT NULL,
  `section_label` VARCHAR(160) NOT NULL,
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `subtitle` VARCHAR(255) NOT NULL DEFAULT '',
  `body_text` MEDIUMTEXT NULL,
  `image_url` VARCHAR(500) NOT NULL DEFAULT '',
  `cta_label` VARCHAR(120) NOT NULL DEFAULT '',
  `cta_link` VARCHAR(255) NOT NULL DEFAULT '',
  `extra_json` JSON NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_page_section` (`page_slug`, `section_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `page_icons` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `page_slug` VARCHAR(80) NOT NULL,
  `item_key` VARCHAR(120) NOT NULL,
  `label` VARCHAR(160) NOT NULL,
  `icon_type` ENUM('lucide', 'svg', 'image') NOT NULL DEFAULT 'lucide',
  `icon_value` TEXT NOT NULL,
  `color` VARCHAR(30) NOT NULL DEFAULT '#FFCC00',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_page_icon` (`page_slug`, `item_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `media_library` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `filename` VARCHAR(255) NOT NULL,
  `original_name` VARCHAR(255) NOT NULL,
  `file_url` VARCHAR(500) NOT NULL,
  `folder` VARCHAR(80) NOT NULL DEFAULT 'general',
  `mime_type` VARCHAR(120) NOT NULL DEFAULT 'image/jpeg',
  `size_bytes` INT UNSIGNED NOT NULL DEFAULT 0,
  `alt_text` VARCHAR(255) NOT NULL DEFAULT '',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_media_folder` (`folder`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `contact_enquiries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(160) NOT NULL,
  `company` VARCHAR(190) NOT NULL DEFAULT '',
  `designation` VARCHAR(160) NOT NULL DEFAULT '',
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(60) NOT NULL DEFAULT '',
  `program` VARCHAR(160) NOT NULL DEFAULT 'General Inquiry',
  `headcount` VARCHAR(80) NOT NULL DEFAULT '',
  `preferred_date` VARCHAR(80) NOT NULL DEFAULT '',
  `message` TEXT NULL,
  `source` VARCHAR(60) NOT NULL DEFAULT 'contact_page',
  `status` ENUM('Pending', 'In Progress', 'Contacted', 'Resolved', 'Archived') NOT NULL DEFAULT 'Pending',
  `admin_notes` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_enquiry_status` (`status`),
  KEY `idx_enquiry_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cms_collections` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `collection_key` VARCHAR(60) NOT NULL,
  `item_id` VARCHAR(80) NOT NULL,
  `data_json` JSON NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_collection_item` (`collection_key`, `item_id`),
  KEY `idx_collection_key` (`collection_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Default site settings row
INSERT IGNORE INTO `site_settings` (`id`) VALUES (1);

-- Default Admin User: admin@happinesssamurai.com / India@9819802672
-- IMPORTANT: Change this password immediately after first login!
INSERT IGNORE INTO `admin_users` (`name`, `email`, `password_hash`, `role`)
VALUES (
  'HQX Super Admin',
  'admin@happinesssamurai.com',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'super_admin'
);
