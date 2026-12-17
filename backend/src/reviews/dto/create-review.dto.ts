import { IsString, IsNumber, IsPositive, IsInt, IsNotEmpty, Min, Max, MaxLength } from "class-validator";

export class CreateReviewDto {
    @IsInt() @IsPositive()
    userId: number;

    @IsInt() @IsPositive()
    productId: number;

    @IsNumber({ maxDecimalPlaces: 1 }) @Min(1) @Max(5)
    userRating: number;

    @IsString() @IsNotEmpty() @MaxLength(255)
    reviewTitle: string;

    @IsString() @IsNotEmpty() @MaxLength(2048)
    reviewDescription: string;
}
