ALTER TABLE `payments` ADD `proofFileKey` varchar(500);--> statement-breakpoint
ALTER TABLE `payments` ADD `proofFileUrl` text;--> statement-breakpoint
ALTER TABLE `payments` ADD `proofFileName` varchar(255);--> statement-breakpoint
ALTER TABLE `payments` ADD `proofMimeType` varchar(100);--> statement-breakpoint
ALTER TABLE `payments` ADD `proofVerified` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `payments` ADD `proofVerifiedAt` timestamp;--> statement-breakpoint
ALTER TABLE `payments` ADD `proofVerifiedBy` int;