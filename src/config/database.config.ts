import { Order } from 'src/entities/order.entity';
import { User } from 'src/entities/user.entity';
import { OrderItem } from 'src/entities/orderItem.entity';
import { Cart } from 'src/entities/cart.entity';
import { CartItem } from 'src/entities/cartItem.entity';
import { FoodItem } from 'src/entities/foodItem.entity';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const dbConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  return {
    type: 'postgres',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_NAME'),
    entities: [Order, User, OrderItem, Cart, CartItem, FoodItem],
    autoLoadEntities: true,
    synchronize: true,
  };
};
