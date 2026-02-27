/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Controller,
  Post,
  Get,
  Param,
  Patch,
  Delete,
  Req,
  Body,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from 'src/dto/add.cart.dto';
import { UpdateCartItemDto } from 'src/dto/update.cart.item.dto';
import express from 'express';

@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @Post()
  async addToCart(@Req() req: express.Request, @Body() dto: AddToCartDto) {
    const userId = (req.user as any).id;
    return this.cartService.addToCart(userId, dto);
  }

  @Get()
  async getMyCart(@Req() req: express.Request) {
    const userId = (req.user as any).id;
    return this.cartService.getUserCart(userId);
  }

  @Patch(':itemId')
  async updateCartItem(
    @Req() req: Request,
    @Param('itemId') itemId: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    const userId = (req.user as any).id;
    return this.cartService.updateCartItem(userId, itemId, dto);
  }

  // @Delete(':itemId')
  // async removeCartItem(@Req() req: Request, @Param('itemId') itemId: string) {
  //   const userId = (req.user as any).id;
  //   return this.cartService.removeCartItem(userId, itemId);
  // }
}
