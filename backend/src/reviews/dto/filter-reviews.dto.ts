import { IsIn, IsInt, IsOptional, IsPositive, Max, Min } from 'class-validator';

const REVIEW_SORT_ORDERS = ['highest_rated', 'lowest_rated'] as const;

export class FilterReviewsDto {

    @IsOptional() @IsInt() @IsPositive()
    productId?: number;


    @IsOptional() @IsInt() @Min(1) @Max(5)
    stars?: number | null;

    @IsIn(REVIEW_SORT_ORDERS)
    sortOrder: (typeof REVIEW_SORT_ORDERS)[number];

    @IsInt() @Min(1)
    currentPage: number;

    @IsInt() @Min(1) @Max(100)
    reviewsPerPage: number;
}
