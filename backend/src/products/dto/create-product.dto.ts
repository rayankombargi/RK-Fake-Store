import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Max, MaxLength, Min } from 'class-validator';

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

    // decimal(2,1), the table allows 1.0 to 5.0
    @IsOptional() @IsNumber({ maxDecimalPlaces: 1 }) @Min(1) @Max(5)
    rating?: number;

    @IsOptional() @IsInt() @Min(0)
    ratingCount?: number;

    @IsOptional() @IsInt() @Min(0)
    stockQuantity?: number;

    // path in the frontend's public folder, e.g. "/products/electronics/12.jpg"
    @IsOptional() @IsString() @MaxLength(512)
    image?: string;
}
