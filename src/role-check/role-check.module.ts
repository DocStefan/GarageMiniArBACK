import { Module } from '@nestjs/common';
import { RoleCheckGuard } from './role-check/role-check.guard.js';

@Module({

    providers: [RoleCheckGuard],
    exports: [RoleCheckGuard]

})
export class RoleCheckModule {}
