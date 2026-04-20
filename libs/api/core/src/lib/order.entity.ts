import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Relation,
} from 'typeorm';
import type { User } from './user.entity';
import type { OrderItem } from './order-item.entity';

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

@Entity('Order')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  orderNumber!: string;

  @Column()
  userId!: string;

  @ManyToOne('User', (user: User) => user.orders)
  @JoinColumn({ name: 'userId' })
  user!: Relation<User>;

  @OneToMany('OrderItem', (item: OrderItem) => item.order, { cascade: true })
  items!: Relation<OrderItem[]>;

  @Column({ type: 'varchar', default: OrderStatus.PENDING })
  status!: OrderStatus;

  @Column({ type: 'varchar', default: PaymentStatus.PENDING })
  paymentStatus!: PaymentStatus;

  @Column('float')
  subtotal!: number;

  @Column('float', { default: 0 })
  discount!: number;

  @Column('float', { default: 0 })
  shippingCost!: number;

  @Column('float')
  total!: number;

  @Column({ nullable: true })
  couponCode?: string;

  // Shipping address snapshot
  @Column()
  shippingFullName!: string;

  @Column()
  shippingPhone!: string;

  @Column()
  shippingAddressLine1!: string;

  @Column({ nullable: true })
  shippingAddressLine2?: string;

  @Column()
  shippingCity!: string;

  @Column()
  shippingState!: string;

  @Column()
  shippingPostalCode!: string;

  @Column({ default: 'EG' })
  shippingCountry!: string;

  @Column({ nullable: true })
  paymentIntentId?: string;

  @Column({ nullable: true })
  notes?: string;

  @Column({ nullable: true })
  cancelReason?: string;

  @Column({ nullable: true })
  cancelledAt?: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date;
}
