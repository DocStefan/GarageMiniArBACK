import { Module } from '@nestjs/common';
import { CatalogoController } from './catalogo/catalogo.controller.js';
import { CatalogoService } from './catalogo.service.js';
import { AuthGuardGuard } from '../auth/auth-guard/auth-guard.guard.js';

@Module({
  controllers: [CatalogoController],
  providers: [CatalogoService, AuthGuardGuard],
  exports: [CatalogoService]

})
export class CatalogoModule {}
