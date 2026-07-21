-- Portfolio Database Schema

CREATE DATABASE IF NOT EXISTS `portfolio_cms`;
USE `portfolio_cms`;

--
-- Table structure for table `admin_users`
--
DROP TABLE IF EXISTS `admin_users`;
CREATE TABLE `admin_users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL UNIQUE,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(50) DEFAULT 'admin',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin_users`
--
INSERT INTO `admin_users` (`id`, `name`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'Aden', 'admin@example.com', '$2b$10$0w7b37a4TTfiXJ2aWAJxm.BYX5.6/jFQKtZU0FRUsqhnHrBU3pDTe', 'admin', '2026-07-01 11:59:30');

--
-- Table structure for table `messages`
--
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `is_read` boolean DEFAULT false,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `messages`
--
INSERT INTO `messages` (`id`, `name`, `email`, `message`, `is_read`, `created_at`) VALUES
(5, 'aden', 'adenzewdu91@gmail.com', 'haflkajshs', 1, '2026-07-01 13:43:23');

--
-- Table structure for table `profile`
--
DROP TABLE IF EXISTS `profile`;
CREATE TABLE `profile` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `bio` text NOT NULL,
  `about` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `profile`
--
INSERT INTO `profile` (`id`, `name`, `title`, `bio`, `about`) VALUES
(1, 'Aden Zewdu', 'Frontend Developer • IT Support • Data Analytics Enthusiast', 'Passionate about Modern web development and Data Analytics.', 'I am a frontend developer and IT support professional with an interest in building clean, responsive web experiences and practical digital solutions. I enjoy combining design, development, and data analytics to create projects that are useful, accessible, and easy to understand.');

--
-- Table structure for table `projects`
--
DROP TABLE IF EXISTS `projects`;
CREATE TABLE `projects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `tech` varchar(255) DEFAULT NULL,
  `link` varchar(500) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `image_url` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `projects`
--
INSERT INTO `projects` (`id`, `title`, `description`, `tech`, `link`, `created_at`, `image_url`) VALUES
(1, 'Secondhand Marketplace System', 'A university project proposing an online marketplace for secondhand household goods. The system includes a centralized quality assurance warehouse to ensure product reliability and improve buyer trust.', 'React - Figma - Documentation - MySQL - JavaScript', '#', '2026-07-01 10:44:19', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80'),
(2, 'AirBnB Performance Dashboard', 'An interactive Tableau dashboard built to analyze AirBnB performance, regional trends, and key business insights through data visualization.', 'Tableau - Data Visualization', 'https://public.tableau.com/views/AirBnBFullProject_17588215330490/Dashboard1?:language=en-GB&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link', '2026-07-01 10:44:19', 'https://images.unsplash.com/photo-1697807650304-907257330a3e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
(3, 'Personal Portfolio Website', 'A responsive portfolio website built with React and Vite featuring a modern landing page, project showcase, and an administrative dashboard.', 'React - JavaScript - CSS - Vite', '#', '2026-07-01 10:44:19', 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80'),
(9, 'Data Professionals Survey Breakdown', 'An interactive Power BI dashboard built to analyze data professionals across multiple factors.', 'Power BI', 'https://app.powerbi.com/links/iVWFBgDFGO?ctid=6cdf2cda-9105-41e8-8574-4597da7a348d&pbi_source=linkShare', '2026-07-02 12:58:54', 'https://images.unsplash.com/photo-1774600122432-dfddc9987ff8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');

--
-- Table structure for table `skills`
--
DROP TABLE IF EXISTS `skills`;
CREATE TABLE `skills` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `skills`
--
INSERT INTO `skills` (`id`, `name`, `created_at`) VALUES
(1, 'React', '2026-07-01 10:54:03'),
(2, 'JavaScript', '2026-07-01 10:54:03'),
(3, 'HTML5', '2026-07-01 10:54:03'),
(4, 'CSS3', '2026-07-01 10:54:03'),
(5, 'Python', '2026-07-01 10:54:03'),
(6, 'Tableau', '2026-07-01 10:54:03'),
(7, 'Git & GitHub', '2026-07-01 10:54:03'),
(8, 'SQL', '2026-07-01 10:54:03'),
(9, 'Figma', '2026-07-01 10:54:03');
