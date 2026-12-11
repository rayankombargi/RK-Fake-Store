import { IsArray, IsInt } from 'class-validator';

export class UpdateWishlistItemDto {
    @IsArray() @IsInt({ each: true })
    products: number[];
}
