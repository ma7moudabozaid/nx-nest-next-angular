import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '@saas/core';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import {
  LoginDto,
  RegisterDto,
  AuthResponse,
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto,
} from '@saas/api-interfaces';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  private async hashValue(value: string): Promise<string> {
    return bcrypt.hash(value, 10);
  }

  private generateTokens(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET || 'super-secret-key',
      expiresIn: (process.env.JWT_EXPIRES_IN || '15m') as any,
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'super-refresh-secret',
      expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN || '7d') as any,
    });
    return { accessToken, refreshToken };
  }

  private sanitizeUser(user: User) {
    const { password, refreshToken, passwordResetToken, passwordResetExpires, ...sanitized } = user as any;
    return sanitized;
  }

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already in use');
    }

    const hashedPassword = await this.hashValue(dto.password);
    const user = this.userRepository.create({
      email: dto.email,
      password: hashedPassword,
      name: dto.name,
      role: UserRole.USER,
    });
    await this.userRepository.save(user);

    const { accessToken, refreshToken } = this.generateTokens(user);
    const hashedRefresh = await this.hashValue(refreshToken);
    await this.userRepository.update(user.id, { refreshToken: hashedRefresh });

    return { accessToken, refreshToken, user: this.sanitizeUser(user) as any };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
      select: ['id', 'email', 'name', 'phone', 'avatarUrl', 'role', 'isActive', 'password', 'createdAt', 'updatedAt'],
    });

    if (!user || !user.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    const isValid = await bcrypt.compare(dto.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { accessToken, refreshToken } = this.generateTokens(user);
    const hashedRefresh = await this.hashValue(refreshToken);
    await this.userRepository.update(user.id, { refreshToken: hashedRefresh });

    return { accessToken, refreshToken, user: this.sanitizeUser(user) as any };
  }

  async refreshTokens(userId: string, rt: string): Promise<AuthResponse> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: ['id', 'email', 'name', 'phone', 'avatarUrl', 'role', 'isActive', 'refreshToken', 'createdAt', 'updatedAt'],
    });

    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Access denied');
    }

    const rtMatches = await bcrypt.compare(rt, user.refreshToken);
    if (!rtMatches) {
      throw new UnauthorizedException('Access denied – invalid refresh token');
    }

    const { accessToken, refreshToken } = this.generateTokens(user);
    const hashedRefresh = await this.hashValue(refreshToken);
    await this.userRepository.update(user.id, { refreshToken: hashedRefresh });

    return { accessToken, refreshToken, user: this.sanitizeUser(user) as any };
  }

  async logout(userId: string): Promise<{ message: string }> {
    await this.userRepository.update(userId, { refreshToken: undefined });
    return { message: 'Logged out successfully' };
  }

  async changePassword(userId: string, dto: ChangePasswordDto): Promise<{ message: string }> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: ['id', 'password'],
    });

    if (!user || !user.password) {
      throw new NotFoundException('User not found');
    }

    const isValid = await bcrypt.compare(dto.currentPassword, user.password);
    if (!isValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    const hashed = await this.hashValue(dto.newPassword);
    await this.userRepository.update(userId, { password: hashed, refreshToken: undefined });
    return { message: 'Password changed successfully' };
  }

  async validateUser(payload: any) {
    const user = await this.userRepository.findOne({
      where: { id: payload.sub },
    });
    if (user && user.isActive) {
      return this.sanitizeUser(user);
    }
    return null;
  }

  async findById(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.sanitizeUser(user);
  }
}
