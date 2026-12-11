import { Controller, Body, Param, Get, Post, ParseIntPipe } from '@nestjs/common';
import { CreateWishlistItemDto } from './dto/create-wishlist-item.dto';
import { UpdateWishlistItemDto } from './dto/update-wishlist-item.dto';
import { WishlistItemsService } from './wishlist-items.service';

@Controller('wishlist-items')
export class WishlistItemsController {
    constructor(private readonly wishlistItemsService : WishlistItemsService) {}

    @Get('fetch/:userId')
    async getUserWishlistItems(@Param('userId', ParseIntPipe) userId : number) {
        return await this.wishlistItemsService.getUserWishlistItems(userId);
    }  

    @Post('update/:userId')
    async updateUserWishlistItems(@Param('userId', ParseIntPipe) userId : number, @Body() products : UpdateWishlistItemDto) {
        return await this.wishlistItemsService.updateUserWishlistItems(userId, products);
    }

}
