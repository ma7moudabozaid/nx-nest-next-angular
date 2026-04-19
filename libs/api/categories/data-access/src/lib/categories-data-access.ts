import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '@saas/core';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async findAll() {
    return this.categoryRepository.find();
  }

  async findOne(id: string) {
    return this.categoryRepository.findOne({
      where: { id },
    });
  }

  async create(data: any) {
    const category = this.categoryRepository.create(data);
    return this.categoryRepository.save(category);
  }

  async update(id: string, data: any) {
    await this.categoryRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.categoryRepository.softDelete(id);
    return { id, deleted: true };
  }
}
