import { Module } from '@nestjs/common';
import { FoodsService } from './foods.service';
import { FoodsController } from './foods.controller';
import { FoodItem } from 'src/entities/foodItem.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([FoodItem])],
  providers: [FoodsService],
  controllers: [FoodsController],
})
export class FoodsModule {}
