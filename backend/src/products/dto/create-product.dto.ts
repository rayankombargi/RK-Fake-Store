import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Max, MaxLength, Min } from 'class-validator';

// rating and ratingCount are not here: they are calculated from reviews, not set by the client
export class CreateProductDto {
    @IsString() @IsNotEmpty() @MaxLength(255)
    title: string;

    // decimal(10,2): at most 2 decimal places
    @IsNumber({ maxDecimalPlaces: 2 }) @IsPositive() @Max(99999999.99)
    price: number;

    @IsOptional() @IsString() @MaxLength(2048)
    description?: string;

    @IsInt() @IsPositive()
    categoryId: number;

    @IsOptional() @IsInt() @Min(0)
    stockQuantity?: number;

    // path in the frontend's public folder, e.g. "/products/electronics/12.jpg"
    @IsOptional() @IsString() @MaxLength(512)
    image?: string;
}
