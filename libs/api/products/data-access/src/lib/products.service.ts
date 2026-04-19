import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Product } from '@saas/core';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async findAll(query: { skip?: number; take?: number; filter?: string }) {
    const { skip, take, filter } = query;
    let whereCondition: any = {};
    if (filter) {
      whereCondition = [
        { name: ILike(`%${filter}%`) },
        { description: ILike(`%${filter}%`) },
      ];
    }

    return this.productRepository.find({
      where: filter ? whereCondition : undefined,
      skip: skip ? +skip : undefined,
      take: take ? +take : undefined,
      relations: ['category'],
    });
  }

  async findOne(id: string) {
    return this.productRepository.findOne({
      where: { id },
      relations: ['category'],
    });
  }

  async create(data: any) {
    const product = this.productRepository.create(data);
    return this.productRepository.save(product);
  }

  async update(id: string, data: any) {
    await this.productRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.productRepository.softDelete(id);
    return { id, deleted: true };
  }
}
