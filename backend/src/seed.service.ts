import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './products/product.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async onModuleInit() {
    const count = await this.productRepo.count();
    if (count > 0) return;
    await this.productRepo.save([
      { name: '노트북 스탠드', description: '높이 조절 가능한 알루미늄 노트북 스탠드', price: 45000, stock: 30 },
      { name: '무선 마우스', description: '블루투스 5.0 무선 마우스', price: 29000, stock: 50 },
      { name: 'USB-C 허브', description: '7in1 멀티포트 USB-C 허브', price: 65000, stock: 20 },
      { name: '키보드 키캡', description: 'PBT 재질 한글 키캡 세트', price: 35000, stock: 15 },
      { name: '모니터 암', description: '싱글 모니터 암 27인치 지원', price: 89000, stock: 10 },
    ]);
    console.log('Seed: 5 products added.');
  }
}
