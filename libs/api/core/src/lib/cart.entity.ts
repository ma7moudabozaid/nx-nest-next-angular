import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
  Relation,
} from 'typeorm';
import type { CartItem } from './cart-item.entity';
import type { User } from './user.entity';

@Entity('Cart')
export class Cart {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @OneToOne('User')
  @JoinColumn({ name: 'userId' })
  user!: Relation<User>;

  @OneToMany('CartItem', (item: CartItem) => item.cart, { cascade: true })
  items!: Relation<CartItem[]>;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
