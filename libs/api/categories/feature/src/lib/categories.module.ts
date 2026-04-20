import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesService } from '@saas/categories-data-access';
import { CategoriesController } from './categories.controller';
import { Category } from '@saas/core';
import { AuthModule } from '@saas/auth-feature';

@Module({
  imports: [TypeOrmModule.forFeature([Category]), AuthModule],
  providers: [CategoriesService],
  controllers: [CategoriesController],
  exports: [CategoriesService],
})
export class CategoriesModule {}
