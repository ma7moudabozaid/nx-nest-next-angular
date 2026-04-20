import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '@saas/core';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  private sanitize(user: User) {
    const { password, refreshToken, passwordResetToken, passwordResetExpires, ...safe } = user as any;
    return safe;
  }

  async findAll(query: { skip?: number; take?: number; role?: string; search?: string }) {
    const { skip = 0, take = 20, role, search } = query;
    const qb = this.userRepository.createQueryBuilder('user')
      .withDeleted()
      .skip(+skip)
      .take(+take)
      .orderBy('user.createdAt', 'DESC');

    if (role) qb.andWhere('user.role = :role', { role });
    if (search) {
      qb.andWhere('(user.name ILIKE :s OR user.email ILIKE :s)', { s: `%${search}%` });
    }

    const [items, total] = await qb.getManyAndCount();
    return {
      items: items.map((u) => this.sanitize(u)),
      total,
      skip: +skip,
      take: +take,
    };
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.sanitize(user);
  }

  async updateProfile(id: string, data: { name?: string; phone?: string; avatarUrl?: string }) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    Object.assign(user, data);
    await this.userRepository.save(user);
    return this.sanitize(user);
  }

  async updateRole(adminId: string, targetId: string, role: UserRole) {
    if (adminId === targetId) {
      throw new ForbiddenException('Cannot change your own role');
    }
    const user = await this.userRepository.findOne({ where: { id: targetId } });
    if (!user) throw new NotFoundException('User not found');
    user.role = role;
    await this.userRepository.save(user);
    return this.sanitize(user);
  }

  async deactivate(adminId: string, targetId: string) {
    if (adminId === targetId) {
      throw new ForbiddenException('Cannot deactivate yourself');
    }
    const user = await this.userRepository.findOne({ where: { id: targetId } });
    if (!user) throw new NotFoundException('User not found');
    user.isActive = false;
    await this.userRepository.save(user);
    return { message: 'User deactivated successfully' };
  }

  async activate(targetId: string) {
    const user = await this.userRepository.findOne({ where: { id: targetId }, withDeleted: true });
    if (!user) throw new NotFoundException('User not found');
    user.isActive = true;
    await this.userRepository.save(user);
    return { message: 'User activated successfully' };
  }

  async softDelete(adminId: string, targetId: string) {
    if (adminId === targetId) {
      throw new ForbiddenException('Cannot delete yourself');
    }
    const user = await this.userRepository.findOne({ where: { id: targetId } });
    if (!user) throw new NotFoundException('User not found');
    await this.userRepository.softDelete(targetId);
    return { message: 'User deleted successfully' };
  }
}
