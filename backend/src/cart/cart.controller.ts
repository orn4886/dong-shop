import { Body, Controller, Get, Post } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart() {
    return this.cartService.getCart();
  }

  @Post()
  addItem(@Body() body: { productId: number; quantity?: number }) {
    return this.cartService.addItem(body.productId, body.quantity ?? 1);
  }
}
