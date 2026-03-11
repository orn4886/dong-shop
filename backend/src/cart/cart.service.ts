import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './cart-item.entity';
import { Product } from '../products/product.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async getCart(): Promise<CartItem[]> {
    return this.cartRepo.find({ relations: ['product'], order: { id: 'ASC' } });
  }

  async addItem(productId: number, quantity: number): Promise<CartItem> {
    const product = await this.productRepo.findOne({ where: { id: productId } });
    if (!product) throw new NotFoundException('상품을 찾을 수 없습니다.');
    let item = await this.cartRepo.findOne({ where: { productId }, relations: ['product'] });
    if (item) {
      item.quantity += quantity;
      await this.cartRepo.save(item);
      return item;
    }
    item = this.cartRepo.create({ productId, quantity });
    await this.cartRepo.save(item);
    return this.cartRepo.findOne({
      where: { id: item.id },
      relations: ['product'],
    }) as Promise<CartItem>;
  }
}
