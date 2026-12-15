import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { eq, and, asc } from 'drizzle-orm';
import { DRIZZLE, type Database } from '../database/database.module';
import {deliveryMethod} from '../database/schema';

@Injectable()
export class DeliveryMethodsService {
    constructor(@Inject(DRIZZLE) private readonly db: Database){}

    getDeliveryMethods() {
        return this.db.select().from(deliveryMethod)
            .where(eq(deliveryMethod.active, true))
            .orderBy(asc(deliveryMethod.cost), asc(deliveryMethod.id));
    }

    async getDeliveryMethod(methodId : string) {
        const [found] = await this.db.select().from(deliveryMethod).where(and(eq(deliveryMethod.id, methodId),eq(deliveryMethod.active,true)));
        if (!found) throw new NotFoundException("Delivery method not found");
        return found;
    }
}
