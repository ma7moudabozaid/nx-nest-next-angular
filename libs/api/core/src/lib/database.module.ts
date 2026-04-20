import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Category } from './category.entity';
import { Product } from './product.entity';
import { Address } from './address.entity';
import { Cart } from './cart.entity';
import { CartItem } from './cart-item.entity';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url:
        process.env.DATABASE_URL ||
        'postgresql://postgres:ma01125@localhost:5433/nxapps_db?schema=public',
      entities: [User, Category, Product, Address, Cart, CartItem, Order, OrderItem],
      synchronize: true, // Use migrations in production!
      autoLoadEntities: true,
    }),
  ],
})
export class DatabaseModule {}
