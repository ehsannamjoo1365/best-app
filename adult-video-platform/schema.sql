-- MySQL 8.0+ schema. Apply only after configuring a dedicated database.
CREATE TABLE users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('member','moderator','admin') NOT NULL DEFAULT 'member',
  status ENUM('pending','active','suspended','deleted') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE age_assurance (
  user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
  provider VARCHAR(80) NULL,
  status ENUM('unverified','pending','verified','rejected','expired') NOT NULL DEFAULT 'unverified',
  jurisdiction CHAR(2) NULL,
  verified_at DATETIME NULL,
  expires_at DATETIME NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE videos (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(190) NOT NULL UNIQUE,
  title VARCHAR(190) NOT NULL,
  synopsis TEXT NOT NULL,
  category VARCHAR(80) NOT NULL,
  language VARCHAR(10) NOT NULL DEFAULT 'en',
  duration_seconds INT UNSIGNED NOT NULL DEFAULT 0,
  access_tier ENUM('free','vip') NOT NULL DEFAULT 'free',
  poster_key VARCHAR(500) NULL,
  media_key VARCHAR(500) NULL,
  rights_reference VARCHAR(190) NOT NULL,
  consent_review_status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  moderation_status ENUM('draft','review','published','blocked') NOT NULL DEFAULT 'draft',
  published_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_video_catalog (moderation_status, published_at),
  INDEX idx_video_category (category, moderation_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE plans (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  price_minor BIGINT UNSIGNED NOT NULL,
  currency CHAR(3) NOT NULL,
  interval_unit ENUM('month','year') NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE subscriptions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  plan_id BIGINT UNSIGNED NOT NULL,
  provider VARCHAR(80) NOT NULL,
  provider_reference VARCHAR(190) NOT NULL UNIQUE,
  status ENUM('pending','active','past_due','cancelled','expired','refunded') NOT NULL DEFAULT 'pending',
  current_period_end DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (plan_id) REFERENCES plans(id),
  INDEX idx_subscription_user (user_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE reports (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  video_id BIGINT UNSIGNED NOT NULL,
  reporter_email VARCHAR(190) NULL,
  reason ENUM('copyright','consent','underage_suspected','privacy','other') NOT NULL,
  details TEXT NULL,
  status ENUM('open','reviewing','resolved','rejected') NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (video_id) REFERENCES videos(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
