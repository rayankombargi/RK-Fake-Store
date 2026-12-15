import { Controller, Param, Get } from '@nestjs/common';
import { DeliveryMethodsService } from './delivery-methods.service';

@Controller('delivery-methods')
export class DeliveryMethodsController {
    constructor(private readonly deliveryMethodsService: DeliveryMethodsService) {}

    @Get()
    getDeliveryMethods() {
        return this.deliveryMethodsService.getDeliveryMethods();
    }

    @Get(':methodID')
    async getDeliveryMethod(@Param('methodID') methodId : string) {
        return await this.deliveryMethodsService.getDeliveryMethod(methodId);
    }
}
