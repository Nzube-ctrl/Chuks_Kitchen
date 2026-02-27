import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Cart } from 'src/entities/cart.entity';
import { OrderController } from './order.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, Cart])],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}
