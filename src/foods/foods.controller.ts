import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FoodsService } from './foods.service';
import { CreateFoodDto } from 'src/dto/create.food.dto';
import { UpdateFoodDto } from 'src/dto/update.food.dto';

@Controller('foods')
export class FoodsController {
  constructor(private foodService: FoodsService) {}

  @Post()
  async create(@Body() dto: CreateFoodDto) {
    return this.foodService.create(dto);
  }

  @Get()
  async findAll() {
    return this.foodService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.foodService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateFoodDto) {
    return this.foodService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.foodService.remove(id);
  }
}
