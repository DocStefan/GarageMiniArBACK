import { Module } from '@nestjs/common';
import { AuthGuardGuard } from './auth-guard/auth-guard.guard.js';

@Module({
    providers: [AuthGuardGuard],
    exports: [AuthGuardGuard]
})
export class AuthModule {}
