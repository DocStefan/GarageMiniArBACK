import { Controller, Headers, Post, UseGuards } from '@nestjs/common';
import { RolesManagerService } from '../roles-manager.service.js';
import { AuthGuardGuard } from '../../auth/auth-guard/auth-guard.guard.js';

@Controller('roles-manager')
export class RolesManagerController {

 constructor (private rolesManagerService: RolesManagerService ) {}

 @UseGuards(AuthGuardGuard)
 @Post()
 setAdminOrUser_Controller(@Headers("Authorization") Authorization: string) {

   return this.rolesManagerService.setAdminOrUser(Authorization)

 }

}
