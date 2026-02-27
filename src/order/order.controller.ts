import { Controller, Post, Body } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async checkout(@Body('userId') userId: string) {
    return this.orderService.checkout(userId);
  }
}
