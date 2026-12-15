// Seeds the delivery_methods table. Safe to run again: existing rows are updated, not duplicated.
//
// Run from backend/ after the migration that creates the table:
//   node --env-file=.env scripts/seed-delivery-methods.mjs
import mysql from 'mysql2/promise';

const METHODS = [
    ['pickup',   'Store Pickup',      0],
    ['standard', 'Standard Delivery', 5],
    ['express',  'Express Delivery',  15],
];

const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

try {
    await connection.query(
        'INSERT INTO delivery_methods (id, label, cost) VALUES ? AS new ON DUPLICATE KEY UPDATE label = new.label, cost = new.cost',
        [METHODS],
    );
    const [rows] = await connection.query('SELECT * FROM delivery_methods');
    console.table(rows);
} finally {
    await connection.end();
}
