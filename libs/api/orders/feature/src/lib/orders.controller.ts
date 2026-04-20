import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { OrdersService } from '@saas/orders-data-access';
import { JwtAuthGuard, RolesGuard, Roles } from '@saas/auth-feature';
import { OrderStatus } from '@saas/core';
import { PlaceOrderDto, CancelOrderDto, UpdateOrderStatusDto } from '@saas/api-interfaces';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  // ── Customer ─────────────────────────────────────────────────────────────────

  @ApiOperation({ summary: 'Place a new order from current cart' })
  @Post()
  placeOrder(@Req() req: any, @Body() dto: PlaceOrderDto) {
    return this.ordersService.placeOrder(req.user.id, dto);
  }

  @ApiOperation({ summary: 'List my orders' })
  @ApiQuery({ name: 'skip', required: false })
  @ApiQuery({ name: 'take', required: false })
  @ApiQuery({ name: 'status', required: false, enum: OrderStatus })
  @Get('my')
  findMyOrders(
    @Req() req: any,
    @Query() query: { skip?: number; take?: number; status?: OrderStatus },
  ) {
    return this.ordersService.findMyOrders(req.user.id, query);
  }

  @ApiOperation({ summary: 'Get a specific order (mine)' })
  @Get('my/:id')
  findMyOrder(@Req() req: any, @Param('id') id: string) {
    return this.ordersService.findMyOrder(req.user.id, id);
  }

  @ApiOperation({ summary: 'Cancel my order' })
  @HttpCode(HttpStatus.OK)
  @Patch('my/:id/cancel')
  cancelOrder(
    @Req() req: any,
    @Param('id') id: string,
    @Body() dto: CancelOrderDto,
  ) {
    return this.ordersService.cancelOrder(req.user.id, id, dto.reason);
  }

  // ── Admin ─────────────────────────────────────────────────────────────────────

  @ApiOperation({ summary: '[Admin] List all orders' })
  @ApiQuery({ name: 'skip', required: false })
  @ApiQuery({ name: 'take', required: false })
  @ApiQuery({ name: 'status', required: false, enum: OrderStatus })
  @ApiQuery({ name: 'userId', required: false })
  @ApiQuery({ name: 'search', required: false })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Get()
  findAll(
    @Query()
    query: {
      skip?: number;
      take?: number;
      status?: OrderStatus;
      userId?: string;
      search?: string;
    },
  ) {
    return this.ordersService.findAll(query);
  }

  @ApiOperation({ summary: '[Admin] Get any order by ID' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @ApiOperation({ summary: '[Admin] Update order status' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.ordersService.updateStatus(id, dto.status);
  }
}
