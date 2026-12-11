import { Injectable, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateWishlistItemDto } from './dto/create-wishlist-item.dto';
import { UpdateWishlistItemDto } from './dto/update-wishlist-item.dto';
import { WishlistItemsController } from './wishlist-items.controller';
import { wishlistItem } from '../database/schema';
import { DRIZZLE, type Database } from '../database/database.module';
import { eq } from 'drizzle-orm';

export const publicWishlistItemColumns = {
    id: wishlistItem.id,
    userId: wishlistItem.userId,
    productId: wishlistItem.productId,
};

export const userWishlistItems = {
    productId: wishlistItem.productId,  
}

@Injectable()
export class WishlistItemsService {
    constructor(@Inject(DRIZZLE) private readonly db: Database) {}

    getWishlistItems() {
        return this.db.select(publicWishlistItemColumns).from(wishlistItem).orderBy(wishlistItem.id);
    }
    async getWishlistItem(wishlistItemId : number) {
        const [found] = await this.db.select(publicWishlistItemColumns).from(wishlistItem).where(eq(wishlistItem.id, wishlistItemId));
        if (!found) throw new NotFoundException("Wishlist item not found");
        return found;
    }

    async getUserWishlistItems(userId : number) {
        return await this.db.select(userWishlistItems).from(wishlistItem).where(eq(wishlistItem.userId, userId)).orderBy(wishlistItem.id);
    }

    async createWishlistItem(dto: CreateWishlistItemDto) {
        try {
            const id = await this.db.transaction(async (tx) => {
                const [result] = await tx.insert(wishlistItem).values({
                    ...dto
            })
            return result.insertId;
            })
            return this.getWishlistItem(id);
        } catch(e) {
            this.rethrowDuplicate(e);
        }
    }

    async updateUserWishlistItems(userId : number, dto : UpdateWishlistItemDto) {
        const productIds = dto.products;
        const uniqueIds = [...new Set(productIds)];

        await this.db.transaction(async (tx) => {
            await tx.delete(wishlistItem).where(eq(wishlistItem.userId, userId));
            if (uniqueIds.length > 0) {     // inserting an empty list is an error
                await tx.insert(wishlistItem).values(
                    uniqueIds.map((productId) => ({ userId, productId })),
                );
            }
        });

        return this.getUserWishlistItems(userId);
    }

    private rethrowDuplicate(e: unknown): never {
        if ((e as { code?: string })?.code === 'ER_DUP_ENTRY' ||
        (e as { cause?: { code?: string } })?.cause?.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Wishlist item already in exists for this user');
        }
    throw e;
    }
  

}
