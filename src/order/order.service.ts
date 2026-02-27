/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/entities/user.entity';
// import { CartItem } from 'src/entities/cartItem.entity';
import { Cart } from 'src/entities/cart.entity';
import { OrderItem } from 'src/entities/orderItem.entity';
import { OrderStatus } from 'src/entities/order.entity';
import { Order } from 'src/entities/order.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order) private readonly orderRepo: Repository<Order>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    @InjectRepository(Cart) private readonly cartRepo: Repository<Cart>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,
  ) {}

  async checkout(userId: string) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user) throw new NotFoundException('User not found');

    const cart = await this.cartRepo.findOne({
      where: {
        user: { id: userId },
        isCheckedOut: false,
      },
      relations: ['items', 'items.food'],
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    let total = 0;

    const orderItems = cart.items.map((item) => {
      const subtotal = item.food.price * item.quantity;
      total += subtotal;

      return this.orderItemRepo.create({
        foodItem: item.food,
        quantity: item.quantity,
        price: item.food.price,
      });
    });

    const order = this.orderRepo.create({
      user,
      items: orderItems,
      totalAmount: total,
    });

    await this.orderRepo.save(order);

    // simulate payment success
    order.status = OrderStatus.PAID;
    await this.orderRepo.save(order);

    cart.isCheckedOut = true;
    await this.cartRepo.save(cart);

    return {
      message: 'Order placed successfully',
      order,
    };
  }
}
