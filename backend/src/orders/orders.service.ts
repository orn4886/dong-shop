import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CartItem } from '../cart/cart-item.entity';
import { Product } from '../products/product.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,
    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async findAll(): Promise<Order[]> {
    return this.orderRepo.find({
      relations: ['items', 'items.product'],
      order: { id: 'DESC' },
    });
  }

  async createFromCart(): Promise<Order> {
    const cartItems = await this.cartRepo.find({ relations: ['product'] });
    if (cartItems.length === 0) {
      throw new BadRequestException('장바구니가 비어 있습니다.');
    }

    const order = this.orderRepo.create({ status: 'pending', totalAmount: 0 });
    await this.orderRepo.save(order);

    let total = 0;
    for (const ci of cartItems) {
      const product = await this.productRepo.findOne({ where: { id: ci.productId } });
      if (!product || product.stock < ci.quantity) {
        await this.orderRepo.remove(order);
        throw new BadRequestException(
          `상품 "${product?.name ?? ci.productId}" 재고가 부족합니다.`,
        );
      }
      const price = Number(product.price);
      const itemTotal = price * ci.quantity;
      total += itemTotal;
      const orderItem = this.orderItemRepo.create({
        orderId: order.id,
        productId: product.id,
        quantity: ci.quantity,
        price,
      });
      await this.orderItemRepo.save(orderItem);
      product.stock -= ci.quantity;
      await this.productRepo.save(product);
    }

    order.totalAmount = total;
    await this.orderRepo.save(order);

    await this.cartRepo.remove(cartItems);

    return this.orderRepo.findOne({
      where: { id: order.id },
      relations: ['items', 'items.product'],
    }) as Promise<Order>;
  }
}
