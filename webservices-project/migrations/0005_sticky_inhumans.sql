ALTER TABLE `gebruikers` MODIFY COLUMN `name` varchar(32) NOT NULL;--> statement-breakpoint
ALTER TABLE `gebruikers` MODIFY COLUMN `firstName` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `gebruikers` MODIFY COLUMN `lastName` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `personages` MODIFY COLUMN `firstName` varchar(32) NOT NULL;--> statement-breakpoint
ALTER TABLE `personages` MODIFY COLUMN `lastName` varchar(32) NOT NULL;--> statement-breakpoint
ALTER TABLE `gebruikers` ADD `roles` json NOT NULL;