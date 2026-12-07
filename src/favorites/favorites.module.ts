import { Module } from '@nestjs/common';
import { FavoritesController } from './favorites/favorites.controller.js';
import { FavoritesService } from './favorites.service.js';

import { CatalogoModule } from '../catalogo/catalogo.module.js';

@Module({
  imports: [CatalogoModule],
  controllers: [FavoritesController],
  providers: [FavoritesService]
})
export class FavoritesModule {}
