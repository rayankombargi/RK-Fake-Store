import { sql } from 'drizzle-orm';
import { int, decimal, varchar, char, mysqlTable, mysqlEnum, datetime, check, boolean } from 'drizzle-orm/mysql-core';

export const user = mysqlTable('users', {
  id: int().autoincrement().primaryKey(),
  firstName: varchar('first_name', {length:255}).notNull(),
  lastName: varchar('last_name', {length:255}).notNull(),
  username: varchar('username', {length:20}).notNull().unique(),
  email: varchar('email', {length:255}).notNull().unique(),
  password: varchar('password', {length:70}).notNull()      // store a hash (bcrypt is 60 chars), never the plain password
});


export const category = mysqlTable('categories', {
    id: int().autoincrement().primaryKey(),
    value: varchar('value', {length: 50}).notNull().unique(),   // e.g. "men's clothing", used in the URL filter
    label: varchar('label', {length: 50}).notNull(),            // e.g. "Men's Clothing"
    tone: varchar('tone', {length: 30}),   
});

export const product = mysqlTable('products', {
    id: int().autoincrement().primaryKey(),
    title: varchar('title', {length: 255}).notNull(),
    price: decimal('price', {precision: 10, scale: 2, mode: 'number'}).notNull(),
    description: varchar('description', {length: 2048}),
    categoryId: int('category_id').notNull().references(() => category.id),
    rating: decimal('rating', {precision: 2, scale: 1, mode: 'number'}),    // average, 1.0 to 5.0; null until rated
    ratingCount: int('rating_count').notNull().default(0),
    stockQuantity: int('stock_quantity').notNull().default(0),
    discountPercentage: decimal('discount_percentage', {precision: 5, scale: 2, mode: 'number'}).notNull().default(0),
    // path inside the frontend's public folder, e.g. "/products/electronics/12.jpg"
    image: varchar('image', {length: 512}),
}, (table) => [
    check('products_rating_range', sql`${table.rating} is null or (${table.rating} >= 1 and ${table.rating} <= 5)`),
    check('products_discount_percentage_min', sql`${table.discountPercentage} is null or ${table.discountPercentage} >= 0`),
]);

export const deliveryMethod = mysqlTable('delivery_methods', {
    id: varchar('id', {length: 30}).primaryKey(), 
    label: varchar('label', {length: 100}).notNull(),
    description: varchar('description', {length: 255}),
    cost: decimal('cost', {precision: 10, scale: 2, mode: 'number'}).notNull().default(0),
    active: boolean('active').notNull().default(true),
});

export const order = mysqlTable('orders', {
    // random id (not a counter) so order URLs can't be guessed
    id: varchar('id', {length: 36}).primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: int('user_id').references(() => user.id, { onDelete: 'set null' }),     // null for guest orders
    date: datetime('date').notNull().default(sql`CURRENT_TIMESTAMP`),

    customerFirstName: varchar('customer_first_name', {length: 255}).notNull(),
    customerLastName: varchar('customer_last_name', {length: 255}).notNull(),
    customerEmail: varchar('customer_email', {length: 255}).notNull(),
    customerPhone: varchar('customer_phone', {length: 30}).notNull(),

    billingStreet: varchar('billing_street', {length: 255}).notNull(),
    billingCity: varchar('billing_city', {length: 100}).notNull(),
    billingState: varchar('billing_state', {length: 100}).notNull(),
    billingZip: varchar('billing_zip', {length: 20}).notNull(),

    // only the brand and the last 4 digits: never the full card number, expiry or CVV
    paymentBrand: varchar('payment_brand', {length: 30}).notNull(),
    paymentLast4: char('payment_last4', {length: 4}).notNull(),

    subtotal: decimal('subtotal', {precision: 10, scale: 2, mode: 'number'}).notNull(),
    // can't be deleted while orders use it (retire it with active = false instead)
    deliveryMethodId: varchar('delivery_method_id', {length: 30}).notNull().references(() => deliveryMethod.id),

    status: mysqlEnum('status', ['pending', 'received']).notNull().default('pending'),
});

// The "items" array of an order, one row per product, with the title and price as they were when ordered
export const orderItem = mysqlTable('order_items', {
    id: int().autoincrement().primaryKey(),
    orderId: varchar('order_id', {length: 36}).notNull().references(() => order.id, { onDelete: 'cascade' }),
    productId: int('product_id').references(() => product.id, { onDelete: 'set null' }),
    title: varchar('title', {length: 255}).notNull(),
    price: decimal('price', {precision: 10, scale: 2, mode: 'number'}).notNull(),
    quantity: int('quantity').notNull(),
});

export const wishlistItem = mysqlTable('wishlist_items', {
    id: int().autoincrement().primaryKey(),
    userId: int('user_id').references(() => user.id, { onDelete: 'set null' }),
    productId: int('product_id').references(() => product.id, { onDelete: 'set null' }),
})

export const review = mysqlTable('user_product_review', {
    id: int().autoincrement().primaryKey(),
    userId: int('user_id').references(() => user.id, { onDelete: 'cascade' }),
    productId: int('product_id').references(() => product.id, { onDelete: 'cascade' }),
    userRating: decimal('user_product_rating', {precision: 2, scale: 1, mode: 'number'}).notNull().default(0.0),
    reviewTitle: varchar('review_title', {length: 255}).notNull(),
    reviewDescription: varchar('review_description', {length: 2048}).notNull(),
    date: datetime('date').notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
    check('review_rating_range', sql`${table.userRating} is null or (${table.userRating} >= 1 and ${table.userRating} <= 5)`)
]);
