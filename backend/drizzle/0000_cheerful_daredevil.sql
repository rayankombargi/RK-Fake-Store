CREATE TABLE `categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`value` varchar(50) NOT NULL,
	`label` varchar(50) NOT NULL,
	`tone` varchar(30),
	CONSTRAINT `categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `categories_value_unique` UNIQUE(`value`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` varchar(36) NOT NULL,
	`user_id` int,
	`date` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`customer_first_name` varchar(255) NOT NULL,
	`customer_last_name` varchar(255) NOT NULL,
	`customer_email` varchar(255) NOT NULL,
	`customer_phone` varchar(30) NOT NULL,
	`billing_street` varchar(255) NOT NULL,
	`billing_city` varchar(100) NOT NULL,
	`billing_state` varchar(100) NOT NULL,
	`billing_zip` varchar(20) NOT NULL,
	`payment_brand` varchar(30) NOT NULL,
	`payment_last4` char(4) NOT NULL,
	`subtotal` decimal(10,2) NOT NULL,
	`delivery_cost` decimal(10,2) NOT NULL DEFAULT 0,
	`total` decimal(10,2) NOT NULL,
	`delivery_method_id` varchar(30) NOT NULL,
	`delivery_method` varchar(100) NOT NULL,
	`status` enum('pending','received') NOT NULL DEFAULT 'pending',
	CONSTRAINT `orders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `order_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`order_id` varchar(36) NOT NULL,
	`product_id` int,
	`title` varchar(255) NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`quantity` int NOT NULL,
	CONSTRAINT `order_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`description` varchar(2048),
	`category_id` int NOT NULL,
	`rating` decimal(2,1),
	`rating_count` int NOT NULL DEFAULT 0,
	`stock_quantity` int NOT NULL DEFAULT 0,
	`image` varchar(512),
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_rating_range` CHECK(`products`.`rating` is null or (`products`.`rating` >= 1 and `products`.`rating` <= 5))
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`first_name` varchar(255) NOT NULL,
	`last_name` varchar(255) NOT NULL,
	`username` varchar(20) NOT NULL,
	`email` varchar(255) NOT NULL,
	`password` varchar(70) NOT NULL,
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_username_unique` UNIQUE(`username`),
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
ALTER TABLE `orders` ADD CONSTRAINT `orders_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `order_items` ADD CONSTRAINT `order_items_order_id_orders_id_fk` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `order_items` ADD CONSTRAINT `order_items_product_id_products_id_fk` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `products` ADD CONSTRAINT `products_category_id_categories_id_fk` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE no action ON UPDATE no action;