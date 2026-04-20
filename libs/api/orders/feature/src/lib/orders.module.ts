import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersService } from '@saas/orders-data-access';
import { OrdersController } from './orders.controller';
import { Order, OrderItem, Cart, CartItem } from '@saas/core';
import { AuthModule } from '@saas/auth-feature';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem, Cart, CartItem]),
    AuthModule,
  ],
  providers: [OrdersService],
  controllers: [OrdersController],
  exports: [OrdersService],
})
export class OrdersModule {}
