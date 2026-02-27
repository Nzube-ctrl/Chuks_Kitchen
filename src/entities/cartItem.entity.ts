import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Cart } from './cart.entity';
import { FoodItem } from './foodItem.entity';

@Entity()
export class CartItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Cart, (cart) => cart.items, {
    onDelete: 'CASCADE',
  })
  cart!: Cart;

  // @ManyToOne(() => FoodItem, (food) => food.cartItems)
  // foodItem!: FoodItem;

  @ManyToOne(() => FoodItem, {
    eager: true,
    onDelete: 'CASCADE',
  })
  food!: FoodItem;

  @Column('int')
  quantity!: number;
}
