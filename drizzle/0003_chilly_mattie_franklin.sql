ALTER TABLE `payments` ADD `extractedAmount` decimal(12,2);--> statement-breakpoint
ALTER TABLE `payments` ADD `extractedDate` date;--> statement-breakpoint
ALTER TABLE `payments` ADD `extractionConfidence` decimal(3,2);--> statement-breakpoint
ALTER TABLE `payments` ADD `extractionStatus` enum('pending','success','failed','manual_review') DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `payments` ADD `extractionNotes` text;