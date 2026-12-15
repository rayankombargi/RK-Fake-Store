import { Injectable, Inject, NotFoundException, ConflictException } from '@nestjs/common';
import { DRIZZLE, type Database } from '../database/database.module';
import { product, category } from '../database/schema';
import { asc, desc, eq, lte, gte, like, sql, and, count } from 'drizzle-orm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductsDto } from './dto/filter-products.dto';
import { publicCategoriesColumns } from '../category/category.service';

// Columns returned to the client: every column of `products`
export const publicProductsColumns = {
    id: product.id,
    title: product.title,
    price: product.price,
    description: product.description,
    categoryId: product.categoryId,
    rating: product.rating,
    ratingCount: product.ratingCount,
    stockQuantity: product.stockQuantity,
    discountPercentage: product.discountPercentage,
    image: product.image,
};

@Injectable()
export class ProductsService {
    constructor(@Inject(DRIZZLE) private readonly db: Database) {}

    async getProduct(productId : number) {
        const [found] = await this.db.select(publicProductsColumns).from(product).where(eq(product.id,productId));
        if (!found)
            throw new NotFoundException('Product not found');
        return found;
    }
    getProducts() {
        return this.db.select(publicProductsColumns).from(product).orderBy(product.id);
    }

    async getFilteredProducts({sortOrder, cat, currentPage, itemsPerPage, minPrice, maxPrice} : FilterProductsDto) {
        const orderClause = new Map([
            ['best_rated', desc(product.rating)],
            ['worst_rated', asc(product.rating)],
            ['most_expensive', desc(product.price)],
            ['least_expensive', asc(product.price)],
            ['alphabetical_ascending', asc(product.title)],
            ['alphabetical_descending', desc(product.title)],
        ]).get(sortOrder) ?? asc(product.id);

        const categoryClause = cat ? eq(category.value,cat) : undefined;
        const minPriceClause = minPrice != null ? gte(product.price, minPrice) : undefined;
        const maxPriceClause = maxPrice != null ? lte(product.price, maxPrice) : undefined;

        const where = and(categoryClause,maxPriceClause, minPriceClause);

        const items =  await this.db.select(publicProductsColumns).from(product)
        .innerJoin(category, eq(product.categoryId, category.id))
        .where(where)
        .orderBy(orderClause, asc(product.id))
        .limit(itemsPerPage)
        .offset((currentPage - 1) * itemsPerPage );

        const [{total}] = await this.db.select({total : count()}).from(product)
        .innerJoin(category, eq(product.categoryId, category.id))
        .where(where)

        return {items, total};
    }

    async getFilteredProductSearchResults(searchQuery : string) {
        const escaped = searchQuery.replace(/[\\%_]/g, '\\$&'); 
        return await this.db.select(publicProductsColumns)
        .from(product)
        .where(like(product.title, `%${escaped}%`))
        .orderBy(product.id)
        .limit(10);
    }

    async getCartProductQuantityCount(id : number) {
        const [found] = await this.db.select({quantity_count : product.stockQuantity}).from(product)
        .where(eq(product.id, id));
        if (!found) throw new NotFoundException('Product not found');
        return found;
    }

    async createProduct(dto : CreateProductDto) {
        try {
            const productId = await this.db.transaction(async (tx) => {
                const [result] = await tx.insert(product).values({
                    ...dto
                })

                return result.insertId;
            })
            return this.getProduct(productId);

        } catch(error) {
            this.rethrowDuplicate(error);
        }
    }

    async updateProduct(id: number, dto : UpdateProductDto) {
        await this.getProduct(id);
        const values = {...dto};
        if (Object.keys(values).length > 0) {
            try {
                await this.db.update(product).set(values).where(eq(product.id,id));
            } catch(e) {
                this.rethrowDuplicate(e);
            }
        }

        return this.getProduct(id);
    } 

    async deleteProduct(id : number) {
        await this.getProduct(id);
        await this.db.delete(product).where(eq(product.id,id));
    }

    private rethrowDuplicate(e: unknown): never {
        if ((e as { code?: string })?.code === 'ER_DUP_ENTRY' ||
        (e as { cause?: { code?: string } })?.cause?.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('product already in use');
        }
    throw e;
    }

}
