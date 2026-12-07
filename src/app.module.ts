import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatalogoModule } from './catalogo/catalogo.module.js';
import { FavoritesModule } from './favorites/favorites.module.js';
import { CartModule } from './cart/cart.module.js';

@Module({
  imports: [CatalogoModule, FavoritesModule, CartModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
