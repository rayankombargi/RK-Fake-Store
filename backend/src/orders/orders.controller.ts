import { Controller, Body, Get, Post, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto} from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
    constructor(private readonly orderServices: OrdersService) {}

    @Get()
    getAllOrders() {
        return this.orderServices.getOrders();
    }

    @Get()
    getOrder(orderId: string) {
        return this.orderServices.getSingleOrder(orderId);
    }

    @Post('customer')
    createOrder(@Body() dto: CreateOrderDto) {
        return this.orderServices.createOrder(dto);
    }

    @Delete()
    deleteOrder(orderId: string) {
        return this.orderServices.deleteOrder(orderId);
    }
}
