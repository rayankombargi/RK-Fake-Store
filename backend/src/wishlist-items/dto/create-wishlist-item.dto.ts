import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateWishlistItemDto {
    @IsNotEmpty() @IsNumber()
    userId: number;
    @IsNotEmpty() @IsNumber()
    productId: number;
}