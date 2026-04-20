import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from '@saas/core';
import { CreateAddressDto, UpdateAddressDto } from '@saas/api-interfaces';

@Injectable()
export class AddressesService {
  constructor(
    @InjectRepository(Address)
    private addressRepository: Repository<Address>,
  ) {}

  async findAll(userId: string) {
    return this.addressRepository.find({
      where: { userId },
      order: { isDefault: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(userId: string, id: string) {
    const address = await this.addressRepository.findOne({ where: { id, userId } });
    if (!address) throw new NotFoundException('Address not found');
    return address;
  }

  async create(userId: string, dto: CreateAddressDto) {
    if (dto.isDefault) {
      await this.addressRepository.update({ userId }, { isDefault: false });
    }
    const address = this.addressRepository.create({ ...dto, userId });
    return this.addressRepository.save(address);
  }

  async update(userId: string, id: string, dto: UpdateAddressDto) {
    const address = await this.findOne(userId, id);
    if (dto.isDefault) {
      await this.addressRepository.update({ userId }, { isDefault: false });
    }
    Object.assign(address, dto);
    return this.addressRepository.save(address);
  }

  async setDefault(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.addressRepository.update({ userId }, { isDefault: false });
    await this.addressRepository.update({ id, userId }, { isDefault: true });
    return this.findOne(userId, id);
  }

  async remove(userId: string, id: string) {
    const address = await this.findOne(userId, id);
    await this.addressRepository.remove(address);
    return { message: 'Address deleted' };
  }
}
