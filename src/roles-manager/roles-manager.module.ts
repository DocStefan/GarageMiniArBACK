import { Module } from '@nestjs/common';
import { RolesManagerController } from './roles-manager/roles-manager.controller.js';
import { RolesManagerService } from './roles-manager.service.js';

@Module({
  controllers: [RolesManagerController],
  providers: [RolesManagerService]
})
export class RolesManagerModule {}
