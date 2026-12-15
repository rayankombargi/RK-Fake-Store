CREATE TABLE `delivery_methods` (
	`id` varchar(30) NOT NULL,
	`label` varchar(100) NOT NULL,
	`description` varchar(255),
	`cost` decimal(10,2) NOT NULL DEFAULT 0,
	`active` boolean NOT NULL DEFAULT true,
	CONSTRAINT `delivery_methods_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
INSERT INTO `delivery_methods` (`id`, `label`, `description`, `cost`) VALUES
	('pickup', 'Store Pickup', 'Collect your order from our store, free of charge.', 0),
	('standard', 'Standard Delivery', 'Delivered to your address in 3-5 business days.', 5),
	('express', 'Express Delivery', 'Delivered to your address in 1-2 business days.', 15);
--> statement-breakpoint
ALTER TABLE `orders` ADD CONSTRAINT `orders_delivery_method_id_delivery_methods_id_fk` FOREIGN KEY (`delivery_method_id`) REFERENCES `delivery_methods`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `orders` DROP COLUMN `delivery_cost`;--> statement-breakpoint
ALTER TABLE `orders` DROP COLUMN `total`;--> statement-breakpoint
ALTER TABLE `orders` DROP COLUMN `delivery_method`;