# FakeStore

FakeStore is a full-stack e-commerce website that I built during my internship in the IT department at **Glava Holding**, under the supervision of **Rachida El Hady**, one of the senior software engineers there.

The goal was to properly learn full-stack development using almost the same stack the department uses on its own platforms. My task was to build an online store with it, learning as I went.

There's no Shopify, WooCommerce or any other e-commerce platform behind it. The store logic, API and database are all built in-house, from scratch. (The sample products are a one-time import from [Fake Store API](https://fakestoreapi.com), just so there's something on the shelves.)

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js, React, TypeScript, CSS Modules |
| Backend | NestJS (REST API), TypeScript |
| ORM | Drizzle ORM |
| Database | MySQL (used for testing) |
| Authentication | JWT stored in an HTTP-only cookie, passwords hashed with bcrypt |

## What it can do

- Register and log in
- Browse products, search them and filter by category
- See discounted prices
- Add items to a cart that's still there after a refresh
- Save products to a wishlist
- Rate and review products
- Check out with a choice of delivery method
- View and print a receipt for an order

## How I built it

I learned these technologies mainly through YouTube, the official documentation and Claude AI.

I used Claude in three ways:

- **Talking through decisions**, such as how to structure page routing, or why orders should use a UUID instead of a numeric ID
- **CSS design**
- **Filling in some repetitive or boilerplate code**
- **Some very complex backend service methods that I struggled to write manually**

A lot of the code, though, I wrote by hand.

I also tried to put what I'd learned about Git into practice, by creating separate branches when adding a feature or fixing something.

## What I learned

Two things that really clicked for me:

- **Cookies for authentication.** After login, the token is kept in an `httpOnly` cookie, so JavaScript running in the browser can't read it. The Next.js server reads it and passes it to the API when it needs to know who you are.
- **When to use `localStorage`.** It's a good fit for things like the shopping cart, which should survive a page refresh but isn't sensitive. A login token doesn't belong there.

And one of those design decisions: an order gets a random UUID because its ID shows up in the URL. With IDs like 1, 2, 3, anyone could guess their way into someone else's order page.

## Database design

I drew this schema diagram with Oracle SQL Developer Data Modeler. To be honest, it was an afterthought rather than the plan I built from, so it differs from the code in places (the `role` column, for example, is for user types I haven't added yet). The source of truth is [schema.ts](backend/src/database/schema.ts).

![Database schema diagram](Schema%20Diagram/RKFakeStoreProjectDBDiagram.png)

[Open the PDF version](Schema%20Diagram/RKFakeStoreProjectDBDiagram.pdf)

## Running it locally

You'll need Node.js, [pnpm](https://pnpm.io) and a MySQL server with an empty database.

### 1. Backend

Create `backend/.env`:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database
SECRETKEY=a_long_random_string
EXPIRESIN=7d
```

Then install, create the tables and start the API:

```bash
cd backend
pnpm install
pnpm exec drizzle-kit migrate
pnpm start:dev
```

### 2. Sample data

Add the categories by running this in your MySQL database:

```sql
INSERT INTO categories (value, label, tone) VALUES
  ('men''s clothing',   'Men''s Clothing',   'men'),
  ('women''s clothing', 'Women''s Clothing', 'women'),
  ('jewelery',          'Jewelery',          'jewelery'),
  ('electronics',       'Electronics',       'electronics');
```

Then, with the backend still running, open a second terminal and seed the delivery methods and products:

```bash
cd backend
node --env-file=.env scripts/seed-delivery-methods.mjs
node scripts/seed-products.mjs
```

### 3. Frontend

Create `fake-store/.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Then start it (keep the backend running):

```bash
cd fake-store
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Room for improvement

This project isn't finished, and there's plenty I'd like to add:

- [ ] Different user types: customers and admins
- [ ] A settings page for managing your account and experience
- [ ] A customer area with order history and status, plus the option to cancel an order or report a complaint
- [ ] An admin interface for managing products and orders
- [ ] Auth guards to secure the REST API (right now only `/auth/me` is protected)
- [ ] Containerizing and deploying the project, if I decide to take it that far

I plan to work on some of these when I come back to the project.

## Acknowledgements

Thank you to Rachida El Hady for supervising me, and to the IT department at Glava Holding for the opportunity.
