import { Injectable, NotFoundException } from '@nestjs/common';
import { AddToCartDto } from 'src/dto/add.cart.dto';
import { Repository } from 'typeorm';
import { Cart } from 'src/entities/cart.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { FoodItem } from 'src/entities/foodItem.entity';
import { CartItem } from 'src/entities/cartItem.entity';
import { UpdateCartItemDto } from 'src/dto/update.cart.item.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart) private readonly cartRepo: Repository<Cart>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    @InjectRepository(FoodItem) private readonly foodRepo: Repository<FoodItem>,
    @InjectRepository(CartItem)
    private readonly cartItemRepo: Repository<CartItem>,
  ) {}

  async addToCart(userId: string, dto: AddToCartDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const food = await this.foodRepo.findOne({ where: { id: dto.foodId } });
    if (!food) {
      throw new NotFoundException('Food not found');
    }

    let cart = await this.cartRepo.findOne({
      where: {
        user: { id: userId },
        isCheckedOut: false,
      },
      relations: ['items'],
    });

    if (!cart) {
      cart = this.cartRepo.create({
        user,
        items: [],
      });
      await this.cartRepo.save(cart);
    }

    const existingItem = cart.items.find((item) => item.food.id === food.id);

    if (existingItem) {
      existingItem.quantity += dto.quantity;
      await this.cartItemRepo.save(existingItem);
    } else {
      const newItem = this.cartItemRepo.create({
        cart,
        food,
        quantity: dto.quantity,
      });

      await this.cartItemRepo.save(newItem);
    }

    return { message: 'Added to cart successfully' };
  }

  //   async removeCartItem(userId: string, itemId: string) {
  //   const item = await this.cartItemRepo.findOne({
  //     where: { id: itemId },
  //     relations: ['cart', 'cart.user'],
  //   });

  //   if (!item || item.cart.user.id !== userId) {
  //     throw new NotFoundException('Cart item not found');
  //   }

  //   await this.cartItemRepo.remove(item);

  //   return { message: 'Item removed from cart' };
  // }

  async removeFromCart(userId: string, foodId: string) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const cart = await this.cartRepo.findOne({
      where: {
        user: { id: userId },
        isCheckedOut: false,
      },
      relations: ['items', 'items.food'],
    });

    if (!cart) throw new NotFoundException('Cart not found');

    const existingItem = cart.items.find((item) => item.food.id === foodId);
    if (!existingItem) throw new NotFoundException('Item not found in cart');

    await this.cartItemRepo.remove(existingItem);

    return { message: 'Item removed from cart successfully' };
  }

  async updateCartItem(userId: string, itemId: string, dto: UpdateCartItemDto) {
    const item = await this.cartItemRepo.findOne({
      where: { id: itemId },
      relations: ['cart', 'cart.user'],
    });

    if (!item || item.cart.user.id !== userId) {
      throw new NotFoundException('Cart item not found');
    }

    item.quantity = dto.quantity;
    await this.cartItemRepo.save(item);

    return { message: 'Cart item updated' };
  }

  async getUserCart(userId: string) {
    const cart = await this.cartRepo.findOne({
      where: {
        user: { id: userId },
        isCheckedOut: false,
      },
      relations: ['items', 'items.food'],
    });

    return cart;
  }
}
