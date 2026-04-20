import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Relation,
} from 'typeorm';
import type { Order } from './order.entity';
import type { Product } from './product.entity';

@Entity('OrderItem')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  orderId!: string;

  @ManyToOne('Order', (order: Order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order!: Relation<Order>;

  @Column()
  productId!: string;

  @ManyToOne('Product')
  @JoinColumn({ name: 'productId' })
  product!: Relation<Product>;

  @Column()
  productName!: string;

  @Column({ nullable: true })
  productImage?: string;

  @Column({ default: 1 })
  quantity!: number;

  @Column('float')
  unitPrice!: number;

  @Column('float')
  subtotal!: number;
}
