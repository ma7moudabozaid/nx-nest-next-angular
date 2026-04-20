import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CartService } from '@saas/cart-data-access';
import { CartController } from './cart.controller';
import { Cart, CartItem, Product } from '@saas/core';
import { AuthModule } from '@saas/auth-feature';

@Module({
  imports: [TypeOrmModule.forFeature([Cart, CartItem, Product]), AuthModule],
  providers: [CartService],
  controllers: [CartController],
  exports: [CartService],
})
export class CartModule {}
