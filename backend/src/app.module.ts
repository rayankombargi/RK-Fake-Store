import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { ProductsModule } from './products/products.module';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { OrdersModule } from './orders/orders.module';
import { OrdersController } from './orders/orders.controller';
import { OrdersService } from './orders/orders.service';
import { OrderItemsModule } from './order-items/order-items.module';
import { OrderItemsController } from './order-items/order-items.controller';
import { OrderItemsService } from './order-items/order-items.service';
import { AuthModule } from './auth/auth.module';
import { CategoryModule } from './category/category.module';
import { WishlistItemsController } from './wishlist-items/wishlist-items.controller';
import { WishlistItemsModule } from './wishlist-items/wishlist-items.module';
import { WishlistItemsService } from './wishlist-items/wishlist-items.service';
import { DeliveryMethodsModule } from './delivery-methods/delivery-methods.module';
import { ReviewsModule } from './reviews/reviews.module';
import { ReviewsController } from './reviews/reviews.controller';
import { ReviewsService } from './reviews/reviews.service';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule, 
    UsersModule, 
    ProductsModule, 
    OrdersModule, OrderItemsModule, AuthModule, CategoryModule, WishlistItemsModule, DeliveryMethodsModule, ReviewsModule
  ],
  controllers: [AppController, UsersController, ProductsController, OrdersController, OrderItemsController, WishlistItemsController, ReviewsController],
  providers: [AppService, UsersService, ProductsService, OrdersService, OrderItemsService, WishlistItemsService, ReviewsService],
})
export class AppModule {}
