import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Relation,
} from 'typeorm';
import type { Cart } from './cart.entity';
import type { Product } from './product.entity';

@Entity('CartItem')
export class CartItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  cartId!: string;

  @ManyToOne('Cart', (cart: Cart) => cart.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cartId' })
  cart!: Relation<Cart>;

  @Column()
  productId!: string;

  @ManyToOne('Product')
  @JoinColumn({ name: 'productId' })
  product!: Relation<Product>;

  @Column({ default: 1 })
  quantity!: number;

  @Column('float')
  unitPrice!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
