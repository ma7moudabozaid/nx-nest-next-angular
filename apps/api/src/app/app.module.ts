import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from '@saas/core';

// Features
import { AuthModule } from '@saas/auth-feature';
import { UsersModule } from '@saas/users-feature';
import { ProductsModule } from '@saas/products-feature';
import { CategoriesModule } from '@saas/categories-feature';
import { CartModule } from '@saas/cart-feature';
import { OrdersModule } from '@saas/orders-feature';
import { AddressesModule } from '@saas/addresses-feature';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    UsersModule,
    ProductsModule,
    CategoriesModule,
    CartModule,
    OrdersModule,
    AddressesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
