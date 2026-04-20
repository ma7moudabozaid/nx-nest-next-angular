import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { JwtRefreshTokenStrategy } from './jwt-refresh.strategy';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtRefreshGuard } from './jwt-refresh.guard';
import { RolesGuard } from './roles.guard';
import { User } from '@saas/core';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    PassportModule,
    JwtModule.register({}),
  ],
  providers: [AuthService, JwtStrategy, JwtRefreshTokenStrategy, JwtAuthGuard, JwtRefreshGuard, RolesGuard],
  controllers: [AuthController],
  exports: [AuthService, JwtAuthGuard, JwtRefreshGuard, RolesGuard, JwtStrategy],
})
export class AuthModule {}
