import { Module } from '@nestjs/common';
import { CartController } from './cart/cart.controller.js';
import { CartService } from './cart.service.js';
import { CatalogoModule } from '../catalogo/catalogo.module.js';

@Module({
  imports: [CatalogoModule],
  controllers: [CartController],
  providers: [CartService]
})
export class CartModule {}
