import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { and, asc, avg, count, desc, eq, gte, lt } from 'drizzle-orm';
import { DRIZZLE, type Database } from '../database/database.module';
import { product, review } from '../database/schema';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { FilterReviewsDto } from './dto/filter-reviews.dto';

export const publicReviewsColumns = {
    id: review.id,
    userId: review.userId,
    productId: review.productId,
    userRating: review.userRating,
    reviewTitle: review.reviewTitle,
    reviewDescription: review.reviewDescription,
    date: review.date,
};

type Transaction = Parameters<Parameters<Database['transaction']>[0]>[0];

@Injectable()
export class ReviewsService {
    constructor(@Inject(DRIZZLE) private readonly db : Database) {}

    getReviews() {
        return this.db.select(publicReviewsColumns).from(review);
    }

    // newest first
    getProductReviews(productId : number) {
        return this.db.select(publicReviewsColumns).from(review)
            .where(eq(review.productId, productId))
            .orderBy(desc(review.date), desc(review.id));
    }

    // one page of the matching reviews, plus how many match in total (for the page buttons)
    async getFilteredReviews({ productId, stars, sortOrder, currentPage, reviewsPerPage } : FilterReviewsDto) {
        const where = and(
            productId != null ? eq(review.productId, productId) : undefined,
            stars != null ? and(gte(review.userRating, stars), lt(review.userRating, stars + 1)) : undefined,
        );
        const byRating = sortOrder === 'lowest_rated' ? asc(review.userRating) : desc(review.userRating);

        const items = await this.db.select(publicReviewsColumns).from(review)
            .where(where)
            .orderBy(byRating, desc(review.date), desc(review.id))     // equal ratings: newest first
            .limit(reviewsPerPage)
            .offset((currentPage - 1) * reviewsPerPage);

        const [{ total }] = await this.db.select({ total: count() }).from(review).where(where);

        return { items, total };
    }

    async getReview(id : number) {
        const [found] = await this.db.select(publicReviewsColumns).from(review).where(eq(review.id, id));
        if (!found) throw new NotFoundException('Review not found');
        return found;
    }

    async createReview(dto : CreateReviewDto) {
        try {
            const reviewId = await this.db.transaction(async (tx) => {
                await this.lockProduct(tx, dto.productId);
                const [result] = await tx.insert(review).values({
                    userId: dto.userId,
                    productId: dto.productId,
                    userRating: dto.userRating,
                    reviewTitle: dto.reviewTitle,
                    reviewDescription: dto.reviewDescription,
                });
                await this.updateProductRating(tx, dto.productId);
                return result.insertId;
            });
            return this.getReview(reviewId);
        } catch (e) {
            this.rethrowMissingReference(e);
        }
    }

    async updateReview(id : number, dto : UpdateReviewDto) {
        const values = {...dto};
        try {
            await this.db.transaction(async (tx) => {
                const current = await this.lockReview(tx, id);
                if (Object.keys(values).length === 0) return;

                // both products change if the review is moved to another one (locked in id order to avoid deadlocks)
                const productIds = [...new Set([current.productId, dto.productId ?? current.productId])]
                    .filter((productId) => productId !== null)
                    .sort((a, b) => a - b);
                for (const productId of productIds) await this.lockProduct(tx, productId);

                await tx.update(review).set(values).where(eq(review.id, id));

                for (const productId of productIds) await this.updateProductRating(tx, productId);
            });
        } catch (e) {
            this.rethrowMissingReference(e);
        }

        return this.getReview(id);
    }

    async deleteReview(id : number) {
        await this.db.transaction(async (tx) => {
            const { productId } = await this.lockReview(tx, id);
            if (productId !== null) await this.lockProduct(tx, productId);

            await tx.delete(review).where(eq(review.id, id));

            if (productId !== null) await this.updateProductRating(tx, productId);
        });
    }

    private async lockReview(tx : Transaction, id : number) {
        const [found] = await tx.select({ productId: review.productId }).from(review)
            .where(eq(review.id, id)).for('update');
        if (!found) throw new NotFoundException('Review not found');
        return found;
    }

    // Held until the transaction ends, so two reviews of one product can't recalculate at the same time
    private async lockProduct(tx : Transaction, productId : number) {
        await tx.select({ id: product.id }).from(product).where(eq(product.id, productId)).for('update');
    }

    // Recalculated from the reviews table every time, so rounding errors can't build up
    private async updateProductRating(tx : Transaction, productId : number) {
        const [stats] = await tx.select({ total: count(), average: avg(review.userRating) })
            .from(review).where(eq(review.productId, productId));

        await tx.update(product).set({
            ratingCount: stats.total,
            rating: stats.average === null ? null : Math.round(Number(stats.average) * 10) / 10,
        }).where(eq(product.id, productId));
    }

    // a userId or productId that doesn't exist is the client's mistake, not a server error
    private rethrowMissingReference(e : unknown) : never {
        if ((e as { code?: string })?.code === 'ER_NO_REFERENCED_ROW_2' ||
            (e as { cause?: { code?: string } })?.cause?.code === 'ER_NO_REFERENCED_ROW_2') {
            throw new BadRequestException('User or product does not exist');
        }
        throw e;
    }
}
