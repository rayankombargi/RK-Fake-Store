// One-off seed: copies https://fakestoreapi.com/products into the backend (POST /products)
// and downloads each image to fake-store/public/<category label>/<id>.<ext>.
//
// Run from backend/ with the backend already running:   node scripts/seed-products.mjs
// Categories must exist first (see http-api-tests/categories.http).
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const API = process.env.API_URL ?? 'http://localhost:3001';
const SOURCE = 'https://fakestoreapi.com/products';
const PUBLIC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../fake-store/public');

async function getJson(url, init) {
    const res = await fetch(url, init);
    if (!res.ok) throw new Error(`${init?.method ?? 'GET'} ${url} -> ${res.status} ${await res.text()}`);
    return res.json();
}

const existing = await getJson(`${API}/products`);
if (existing.length > 0) {
    console.error(`Aborting: ${API}/products already has ${existing.length} products (would create duplicates).`);
    process.exit(1);
}

const categories = await getJson(`${API}/categories`);
const byValue = new Map(categories.map((c) => [c.value, c]));

const products = (await getJson(SOURCE)).sort((a, b) => a.id - b.id);   // ids end up 1..20, same as the source

for (const p of products) {
    const category = byValue.get(p.category);
    if (!category) throw new Error(`No category "${p.category}" in the backend (product ${p.id}). Create the categories first.`);

    // image -> fake-store/public/<category label>/<id>.<ext>
    const ext = path.extname(new URL(p.image).pathname) || '.jpg';
    const dir = path.join(PUBLIC_DIR, category.label);
    await mkdir(dir, { recursive: true });
    const img = await fetch(p.image);
    if (!img.ok) throw new Error(`Image ${p.image} -> ${img.status}`);
    await writeFile(path.join(dir, `${p.id}${ext}`), Buffer.from(await img.arrayBuffer()));

    // URL path as the browser will request it (spaces etc. encoded; the apostrophe is legal in a path)
    const imagePath = `/${encodeURIComponent(category.label)}/${p.id}${ext}`;

    const created = await getJson(`${API}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: p.title,
            price: p.price,
            description: p.description,
            categoryId: category.id,
            rating: p.rating.rate,
            ratingCount: p.rating.count,
            image: imagePath,
        }),
    });
    console.log(`#${created.id} ${p.title.slice(0, 40)} -> ${imagePath}`);
}
console.log(`Done: ${products.length} products.`);
