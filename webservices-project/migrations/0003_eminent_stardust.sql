CREATE TABLE `locaties` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`naam` varchar(255) NOT NULL,
	`beschrijving` text NOT NULL,
	`verhaal_id` int unsigned NOT NULL,
	CONSTRAINT `locaties_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `personage_relaties` (
	`van_personage_id` int unsigned NOT NULL,
	`naar_personage_id` int unsigned NOT NULL,
	`relatieType` enum('vijanden','ouder','siblings','kind','vrienden')
);
--> statement-breakpoint
CREATE TABLE `posts` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`inhoud` text NOT NULL,
	`soort` boolean NOT NULL,
	`datum` date NOT NULL,
	`locatie_id` int unsigned,
	`personage_id` int unsigned NOT NULL,
	`post_id` int unsigned,
	CONSTRAINT `posts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `verhalen` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`titel` varchar(255) NOT NULL,
	`omschrijving` text NOT NULL,
	`is_prive` boolean NOT NULL,
	`maker_id` int unsigned NOT NULL,
	CONSTRAINT `verhalen_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `personages` ADD `user_id` int unsigned NOT NULL;--> statement-breakpoint
ALTER TABLE `personages` ADD `verhaal_id` int unsigned;--> statement-breakpoint
ALTER TABLE `locaties` ADD CONSTRAINT `locaties_verhaal_id_verhalen_id_fk` FOREIGN KEY (`verhaal_id`) REFERENCES `verhalen`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `personage_relaties` ADD CONSTRAINT `personage_relaties_van_personage_id_personages_id_fk` FOREIGN KEY (`van_personage_id`) REFERENCES `personages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `personage_relaties` ADD CONSTRAINT `personage_relaties_naar_personage_id_personages_id_fk` FOREIGN KEY (`naar_personage_id`) REFERENCES `personages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `posts` ADD CONSTRAINT `posts_locatie_id_locaties_id_fk` FOREIGN KEY (`locatie_id`) REFERENCES `locaties`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `posts` ADD CONSTRAINT `posts_personage_id_personages_id_fk` FOREIGN KEY (`personage_id`) REFERENCES `personages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `posts` ADD CONSTRAINT `posts_post_id_posts_id_fk` FOREIGN KEY (`post_id`) REFERENCES `posts`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `verhalen` ADD CONSTRAINT `verhalen_maker_id_gebruikers_id_fk` FOREIGN KEY (`maker_id`) REFERENCES `gebruikers`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `personages` ADD CONSTRAINT `personages_user_id_gebruikers_id_fk` FOREIGN KEY (`user_id`) REFERENCES `gebruikers`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `personages` ADD CONSTRAINT `personages_verhaal_id_verhalen_id_fk` FOREIGN KEY (`verhaal_id`) REFERENCES `verhalen`(`id`) ON DELETE set null ON UPDATE no action;