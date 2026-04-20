import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AddressesService } from '@saas/addresses-data-access';
import { AddressesController } from './addresses.controller';
import { Address } from '@saas/core';
import { AuthModule } from '@saas/auth-feature';

@Module({
  imports: [TypeOrmModule.forFeature([Address]), AuthModule],
  providers: [AddressesService],
  controllers: [AddressesController],
  exports: [AddressesService],
})
export class AddressesModule {}
