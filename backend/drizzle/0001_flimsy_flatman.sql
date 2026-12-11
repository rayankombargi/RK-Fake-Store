CREATE TABLE `wishlist-items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int,
	`product_id` int,
	CONSTRAINT `wishlist-items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `wishlist-items` ADD CONSTRAINT `wishlist-items_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `wishlist-items` ADD CONSTRAINT `wishlist-items_product_id_products_id_fk` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE set null ON UPDATE no action;