/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateFoodDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description!: string;

  @IsNumber()
  price!: number;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;
}
