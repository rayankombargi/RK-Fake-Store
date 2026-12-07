import { Type } from 'class-transformer';
import {
    ArrayMinSize,
    IsArray,
    IsDefined,
    IsEmail,
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString,
    Matches,
    Max,
    MaxLength,
    Min,
    ValidateNested,
} from 'class-validator';

// Nested classes come first: the decorators below reference them while CreateOrderDto is being defined.

export class OrderCustomerDto {
    @IsString() @IsNotEmpty() @MaxLength(255)
    firstName: string;

    @IsString() @IsNotEmpty() @MaxLength(255)
    lastName: string;

    @IsEmail() @MaxLength(255)
    email: string;

    // same rule as the phone field in the checkout form
    @IsString() @Matches(/^[0-9 +\-]{7,20}$/, { message: 'phone must contain 7-20 digits, spaces, + or -' })
    phone: string;
}

export class OrderBillingDto {
    @IsString() @IsNotEmpty() @MaxLength(255)
    street: string;

    @IsString() @IsNotEmpty() @MaxLength(100)
    city: string;

    @IsString() @IsNotEmpty() @MaxLength(100)
    state: string;

    @IsString() @IsNotEmpty() @MaxLength(20)
    zip: string;
}

// Only the brand and the last 4 digits are ever accepted: never the full card number, expiry or CVV
export class OrderPaymentDto {
    @IsString() @IsNotEmpty() @MaxLength(30)
    brand: string;

    @Matches(/^\d{4}$/, { message: 'last4 must be exactly 4 digits' })
    last4: string;
}

// The client only says WHICH product and HOW MANY. Title and price are read from the products table.
export class OrderItemInputDto {
    @IsInt() @IsPositive()
    productId: number;

    @IsInt() @Min(1) @Max(99)
    quantity: number;
}

// Not in this DTO on purpose:
//  - userId: comes from the logged-in user, never from the request body
//  - subtotal / deliveryCost / total: the server calculates them, so a client can't pay less
//  - id, date, status: set by the server
// @IsDefined() is needed next to @ValidateNested(): without it, a missing object passes validation
export class CreateOrderDto {

    @IsNumber() @IsOptional()
    userId : number;

    @IsDefined() @ValidateNested() @Type(() => OrderCustomerDto)
    customer: OrderCustomerDto;

    @IsDefined() @ValidateNested() @Type(() => OrderBillingDto)
    billing: OrderBillingDto;

    @IsDefined() @ValidateNested() @Type(() => OrderPaymentDto)
    payment: OrderPaymentDto;

    @IsString() @IsNotEmpty() @MaxLength(30)
    deliveryMethodId: string;

    @IsArray() @ArrayMinSize(1)
    @ValidateNested({ each: true }) @Type(() => OrderItemInputDto)
    items: OrderItemInputDto[];
}
