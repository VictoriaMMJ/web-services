CREATE TABLE `gebruikers` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`name` varchar(31) NOT NULL,
	`email` varchar(255) NOT NULL,
	`password` varchar(255) NOT NULL,
	`firstName` varchar(63) NOT NULL,
	`lastName` varchar(63) NOT NULL,
	CONSTRAINT `gebruikers_id` PRIMARY KEY(`id`),
	CONSTRAINT `idx_username_unique` UNIQUE(`name`),
	CONSTRAINT `idx_email_unique` UNIQUE(`email`)
);
