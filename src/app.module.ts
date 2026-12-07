import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatalogoModule } from './catalogo/catalogo.module.js';
import { FavoritesModule } from './favorites/favorites.module.js';

@Module({
  imports: [CatalogoModule, FavoritesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
