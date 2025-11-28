ALTER TABLE `gebruikers` RENAME COLUMN `password` TO `password_hash`;--> statement-breakpoint
ALTER TABLE `personages` MODIFY COLUMN `foto` text;