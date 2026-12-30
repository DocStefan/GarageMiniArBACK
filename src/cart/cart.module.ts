import { Module } from '@nestjs/common';
import { CartController } from './cart/cart.controller.js';
import { CartService } from './cart.service.js';
import { CatalogoModule } from '../catalogo/catalogo.module.js';
import { AuthGuardGuard } from '../auth/auth-guard/auth-guard.guard.js';

@Module({
  imports: [CatalogoModule],
  controllers: [CartController],
  providers: [CartService, AuthGuardGuard]
})
export class CartModule {}
