import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Category } from './category.entity';
import { Product } from './product.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url:
        process.env.DATABASE_URL ||
        'postgresql://postgres:ma01125@localhost:5433/nxapps_db?schema=public',
      entities: [User, Category, Product],
      synchronize: true, // Use carefully in production!
      autoLoadEntities: true,
    }),
  ],
})
export class DatabaseModule {}
