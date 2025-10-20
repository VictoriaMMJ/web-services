CREATE TABLE `personages` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`firstName` text NOT NULL,
	`lastName` varchar(31) NOT NULL,
	`foto` text NOT NULL,
	CONSTRAINT `personages_id` PRIMARY KEY(`id`)
);
