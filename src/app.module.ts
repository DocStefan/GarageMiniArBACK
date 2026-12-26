import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatalogoModule } from './catalogo/catalogo.module.js';
import { FavoritesModule } from './favorites/favorites.module.js';
import { CartModule } from './cart/cart.module.js';
import { AuthModule } from './auth/auth.module.js';
import { RolesManagerModule } from './roles-manager/roles-manager.module.js';
import { RoleCheckModule } from './role-check/role-check.module.js';

@Module({
  imports: [CatalogoModule, FavoritesModule, CartModule, AuthModule, RolesManagerModule, RoleCheckModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
