import { IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

const SORT_ORDERS = ['best_rated', 'worst_rated', 'most_expensive', 'least_expensive', 'alphabetical_ascending', 'alphabetical_descending'] as const;

export class FilterProductsDto {
    @IsIn(SORT_ORDERS)
    sortOrder: (typeof SORT_ORDERS)[number];

    @IsOptional() @IsString() @IsNotEmpty()
    cat?: string | null;

    @IsInt() @Min(1)
    currentPage: number;

    @IsInt() @Min(1) @Max(100)
    itemsPerPage: number;

    @IsOptional() @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(9999)
    minPrice?: number | null;

    @IsOptional() @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(9999)
    maxPrice?: number | null;
}
