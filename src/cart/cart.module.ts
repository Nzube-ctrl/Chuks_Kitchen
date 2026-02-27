import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Cart } from 'src/entities/cart.entity';
import { User } from 'src/entities/user.entity';
import { FoodItem } from 'src/entities/foodItem.entity';
import { CartController } from './cart.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Cart, User, FoodItem])],
  providers: [CartService],
  controllers: [CartController],
})
export class CartModule {}
