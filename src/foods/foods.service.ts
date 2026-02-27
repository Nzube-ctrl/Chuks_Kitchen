import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoodItem } from 'src/entities/foodItem.entity';
import { CreateFoodDto } from 'src/dto/create.food.dto';
import { UpdateFoodDto } from 'src/dto/update.food.dto';

@Injectable()
export class FoodsService {
  constructor(
    @InjectRepository(FoodItem) private readonly foodRepo: Repository<FoodItem>,
  ) {}

  async create(dto: CreateFoodDto): Promise<FoodItem> {
    const food = this.foodRepo.create(dto);
    return this.foodRepo.save(food);
  }

  async findAll(): Promise<FoodItem[]> {
    return this.foodRepo.find({
      where: { isAvailable: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<FoodItem> {
    const food = await this.foodRepo.findOne({ where: { id } });
    if (!food) {
      throw new NotFoundException('Food not found');
    }
    return food;
  }

  async update(id: string, dto: UpdateFoodDto): Promise<FoodItem> {
    const food = await this.findOne(id);

    Object.assign(food, dto);

    return this.foodRepo.save(food);
  }

  async remove(id: string): Promise<void> {
    const food = await this.findOne(id);
    await this.foodRepo.remove(food);
  }
}
