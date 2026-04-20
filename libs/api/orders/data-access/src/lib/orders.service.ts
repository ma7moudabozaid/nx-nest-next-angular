import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Order,
  OrderItem,
  OrderStatus,
  Cart,
  CartItem,
  UserRole,
} from '@saas/core';
import { PlaceOrderDto } from '@saas/api-interfaces';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    @InjectRepository(Cart)
    private cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private cartItemRepository: Repository<CartItem>,
  ) {}

  private generateOrderNumber(): string {
    const ts = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${ts}-${rand}`;
  }

  async placeOrder(userId: string, dto: PlaceOrderDto): Promise<Order> {
    const cart = await this.cartRepository.findOne({
      where: { userId },
      relations: ['items', 'items.product'],
    });

    if (!cart || !cart.items || cart.items.length === 0) {
      throw new BadRequestException('Your cart is empty');
    }

    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
    const shippingCost = dto.shippingCost ?? 0;
    const discount = dto.discount ?? 0;
    const total = subtotal + shippingCost - discount;

    const order = this.orderRepository.create({
      orderNumber: this.generateOrderNumber(),
      userId,
      status: OrderStatus.PENDING,
      subtotal: +subtotal.toFixed(2),
      discount: +discount.toFixed(2),
      shippingCost: +shippingCost.toFixed(2),
      total: +total.toFixed(2),
      couponCode: dto.couponCode,
      notes: dto.notes,
      // Shipping snapshot
      shippingFullName: dto.shippingAddress.fullName,
      shippingPhone: dto.shippingAddress.phone,
      shippingAddressLine1: dto.shippingAddress.addressLine1,
      shippingAddressLine2: dto.shippingAddress.addressLine2,
      shippingCity: dto.shippingAddress.city,
      shippingState: dto.shippingAddress.state,
      shippingPostalCode: dto.shippingAddress.postalCode,
      shippingCountry: dto.shippingAddress.country ?? 'EG',
    });

    const savedOrder = await this.orderRepository.save(order);

    // Create order items from cart items
    const orderItems = cart.items.map((cartItem) =>
      this.orderItemRepository.create({
        orderId: savedOrder.id,
        productId: cartItem.productId,
        productName: cartItem.product?.name ?? 'Unknown',
        productImage: cartItem.product?.imageUrl,
        quantity: cartItem.quantity,
        unitPrice: cartItem.unitPrice,
        subtotal: +(cartItem.unitPrice * cartItem.quantity).toFixed(2),
      }),
    );
    await this.orderItemRepository.save(orderItems);

    // Clear the cart after successful order placement
    await this.cartItemRepository.remove(cart.items);

    return this.orderRepository.findOne({
      where: { id: savedOrder.id },
      relations: ['items'],
    }) as Promise<Order>;
  }

  async findMyOrders(
    userId: string,
    query: { skip?: number; take?: number; status?: OrderStatus },
  ) {
    const { skip = 0, take = 20, status } = query;
    const qb = this.orderRepository
      .createQueryBuilder('order')
      .where('order.userId = :userId', { userId })
      .leftJoinAndSelect('order.items', 'items')
      .orderBy('order.createdAt', 'DESC')
      .skip(+skip)
      .take(+take);

    if (status) qb.andWhere('order.status = :status', { status });

    const [items, total] = await qb.getManyAndCount();
    return { items, total, skip: +skip, take: +take };
  }

  async findMyOrder(userId: string, orderId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId, userId },
      relations: ['items', 'items.product'],
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async cancelOrder(userId: string, orderId: string, reason?: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId, userId },
    });
    if (!order) throw new NotFoundException('Order not found');

    const cancellable: OrderStatus[] = [OrderStatus.PENDING, OrderStatus.CONFIRMED];
    if (!cancellable.includes(order.status)) {
      throw new BadRequestException(`Cannot cancel an order with status: ${order.status}`);
    }

    order.status = OrderStatus.CANCELLED;
    order.cancelReason = reason;
    order.cancelledAt = new Date();
    return this.orderRepository.save(order);
  }

  // ── Admin ────────────────────────────────────────────────────────────────────

  async findAll(query: {
    skip?: number;
    take?: number;
    status?: OrderStatus;
    userId?: string;
    search?: string;
  }) {
    const { skip = 0, take = 20, status, userId, search } = query;
    const qb = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndSelect('order.user', 'user')
      .orderBy('order.createdAt', 'DESC')
      .skip(+skip)
      .take(+take);

    if (status) qb.andWhere('order.status = :status', { status });
    if (userId) qb.andWhere('order.userId = :userId', { userId });
    if (search) {
      qb.andWhere('(order.orderNumber ILIKE :s OR user.email ILIKE :s)', { s: `%${search}%` });
    }

    const [items, total] = await qb.getManyAndCount();
    return { items, total, skip: +skip, take: +take };
  }

  async findOne(orderId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['items', 'items.product', 'user'],
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async updateStatus(orderId: string, status: OrderStatus) {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');
    order.status = status;
    return this.orderRepository.save(order);
  }
}
