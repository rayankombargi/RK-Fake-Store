import { IsInt, IsPositive, IsUUID, Max, Min } from 'class-validator';

export class CreateOrderItemDto {
    @IsUUID()
    orderId: string;

    @IsInt() @IsPositive()
    productId: number;

    @IsInt() @Min(1) @Max(99)
    quantity: number;
}
