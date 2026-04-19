import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '@saas/auth-feature';
import { ProductsModule } from '@saas/products-feature';
import { CategoriesModule } from '@saas/categories-feature';
import { DatabaseModule } from '@saas/core';

@Module({
  imports: [DatabaseModule, AuthModule, ProductsModule, CategoriesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
