import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CartItem } from './cartItem.entity';
import { OrderItem } from './orderItem.entity';

@Entity('foods')
export class FoodItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column('text', { nullable: true })
  description!: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  price!: number;

  @Column({ default: true })
  isAvailable!: boolean;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.foodItem)
  orderItems!: OrderItem[];

  @OneToMany(() => CartItem, (cartItem) => cartItem.foodItem)
  cartItems!: CartItem[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
