import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AddressesService } from '@saas/addresses-data-access';
import { JwtAuthGuard } from '@saas/auth-feature';
import { CreateAddressDto, UpdateAddressDto } from '@saas/api-interfaces';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Addresses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('addresses')
export class AddressesController {
  constructor(private addressesService: AddressesService) {}

  @ApiOperation({ summary: 'List my saved addresses' })
  @Get()
  findAll(@Req() req: any) {
    return this.addressesService.findAll(req.user.id);
  }

  @ApiOperation({ summary: 'Get a specific address' })
  @Get(':id')
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.addressesService.findOne(req.user.id, id);
  }

  @ApiOperation({ summary: 'Create a new address' })
  @Post()
  create(@Req() req: any, @Body() dto: CreateAddressDto) {
    return this.addressesService.create(req.user.id, dto);
  }

  @ApiOperation({ summary: 'Update an address' })
  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateAddressDto) {
    return this.addressesService.update(req.user.id, id, dto);
  }

  @ApiOperation({ summary: 'Set an address as default' })
  @HttpCode(HttpStatus.OK)
  @Patch(':id/default')
  setDefault(@Req() req: any, @Param('id') id: string) {
    return this.addressesService.setDefault(req.user.id, id);
  }

  @ApiOperation({ summary: 'Delete an address' })
  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this.addressesService.remove(req.user.id, id);
  }
}
