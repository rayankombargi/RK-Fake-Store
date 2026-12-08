import { BadRequestException, Injectable, Inject, NotFoundException, ConflictException } from '@nestjs/common';
import { eq, gte, inArray, and, sql } from 'drizzle-orm';
import { order, orderItem, product } from '../database/schema';
import { CreateOrderDto } from './dto/create-order.dto';

import {DRIZZLE, type Database} from '../database/database.module'

export const publicOrdersColumns = {
    id: order.id,
    userId: order.userId,
    date: order.date,

    customerFirstName: order.customerFirstName,
    customerLastName: order.customerLastName,
    customerEmail: order.customerEmail,
    customerPhone: order.customerPhone,

    billingStreet: order.billingStreet,
    billingCity: order.billingCity,
    billingState: order.billingState,
    billingZip: order.billingZip,

    paymentBrand: order.paymentBrand,
    paymentLast4: order.paymentLast4,

    subtotal: order.subtotal,
    deliveryCost: order.deliveryCost,
    total: order.total,
    deliveryMethodId: order.deliveryMethodId,
    deliveryMethod: order.deliveryMethod,

    status: order.status,
};

const DELIVERY_OPTIONS: Record<string, { label: string; cost: number }> = {
    pickup:   { label: 'Store Pickup',      cost: 0 },
    standard: { label: 'Standard Delivery', cost: 5 },
    express:  { label: 'Express Delivery',  cost: 15 },
};

@Injectable()
export class OrdersService {
    constructor(@Inject(DRIZZLE) private readonly db: Database){}
    getOrders()  {
        return this.db.select(publicOrdersColumns).from(order);
    }
    async getSingleOrder(orderId : string) {
        const [found] = await this.db.select(publicOrdersColumns).from(order).where(eq(order.id, orderId));
        if (!found) throw new NotFoundException("Order not found.")
        const items = await this.db.select().from(orderItem)
        .where(eq(orderItem.orderId, orderId))

        return {...found, items};
    }
    async createOrder(dto: CreateOrderDto) {

        // 1. The delivery method is looked up on the server: the client only sends its id
        const delivery = DELIVERY_OPTIONS[dto.deliveryMethodId];
        if (!delivery) {
            throw new BadRequestException(`Unknown delivery method "${dto.deliveryMethodId}"`);
        }

        // 2. Same product listed twice -> one line with the quantities added
        const quantities = new Map<number, number>();
        for (const item of dto.items) {
            quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
        }

        // 3. Title and price come from the products table, never from the request
        const products = await this.db
            .select({ id: product.id, title: product.title, price: product.price })
            .from(product)
            .where(inArray(product.id, [...quantities.keys()]));
        if (products.length !== quantities.size) {
            throw new BadRequestException('One or more products do not exist');
        }

        // 4. Totals are calculated here (in cents to avoid 0.1 + 0.2 float errors)
        const subtotalCents = products.reduce(
            (sum, p) => sum + Math.round(p.price * 100) * quantities.get(p.id)!, 0);
        const subtotal = subtotalCents / 100;
        const total = (subtotalCents + delivery.cost * 100) / 100;

        // 5. MySQL can't return the inserted row, so the id is generated here
        const id = crypto.randomUUID();

        // 6. Order + its items are saved together: if one insert fails, nothing is saved
        await this.db.transaction(async (tx) => {
            for (const p of products) {
                const quantity = quantities.get(p.id)!;
                const [result] = await tx.update(product)
                    .set({ stockQuantity: sql`${product.stockQuantity} - ${quantity}` })
                    .where(and(eq(product.id, p.id), gte(product.stockQuantity, quantity)));

                if (result.affectedRows === 0) {
                    throw new ConflictException(`Not enough stock for "${p.title}"`);
                }
            }
            await tx.insert(order).values({
                id,
                userId: dto.userId || null,
                customerFirstName: dto.customer.firstName,
                customerLastName: dto.customer.lastName,
                customerEmail: dto.customer.email,
                customerPhone: dto.customer.phone,
                billingStreet: dto.billing.street,
                billingCity: dto.billing.city,
                billingState: dto.billing.state,
                billingZip: dto.billing.zip,
                paymentBrand: dto.payment.brand,
                paymentLast4: dto.payment.last4,
                subtotal,
                deliveryCost: delivery.cost,
                total,
                deliveryMethodId: dto.deliveryMethodId,
                deliveryMethod: delivery.label,
            });
            await tx.insert(orderItem).values(
                products.map((p) => ({
                    orderId: id,
                    productId: p.id,
                    title: p.title,
                    price: p.price,
                    quantity: quantities.get(p.id)!,
                })),
            );
        });

        return { orderId: id };
    }

    async deleteOrder(orderId: string) {
        await this.getSingleOrder(orderId);
        await this.db.delete(order).where(eq(order.id,orderId));
    }
}
