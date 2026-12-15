import { Module } from '@nestjs/common';
import { DeliveryMethodsService } from './delivery-methods.service';
import { DeliveryMethodsController } from './delivery-methods.controller';

@Module({
  providers: [DeliveryMethodsService],
  controllers: [DeliveryMethodsController]
})
export class DeliveryMethodsModule {}
