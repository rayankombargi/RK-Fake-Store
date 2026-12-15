CREATE TABLE `user_product_review` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int,
	`product_id` int,
	`user_product_rating` decimal(2,1) NOT NULL DEFAULT 0,
	`review_title` varchar(255) NOT NULL,
	`review_description` varchar(2048) NOT NULL,
	`date` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `user_product_review_id` PRIMARY KEY(`id`),
	CONSTRAINT `review_rating_range` CHECK(`user_product_review`.`user_product_rating` is null or (`user_product_review`.`user_product_rating` >= 1 and `user_product_review`.`user_product_rating` <= 5))
);
--> statement-breakpoint
ALTER TABLE `user_product_review` ADD CONSTRAINT `user_product_review_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_product_review` ADD CONSTRAINT `user_product_review_product_id_products_id_fk` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE cascade ON UPDATE no action;