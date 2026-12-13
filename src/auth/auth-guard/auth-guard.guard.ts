import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { adminAuth } from '../../config/firebase-admin.js';

@Injectable()
export class AuthGuardGuard implements CanActivate {

    async canActivate(context: ExecutionContext): Promise<boolean> {

        const request = context.switchToHttp().getRequest();

        const authHeader = request.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            throw new UnauthorizedException();
        }

        const token = authHeader.split(" ")[1];

        try {

            const decodedToken = await adminAuth.verifyIdToken(token);

            request.user = decodedToken;

            return true;

        } catch {

            throw new UnauthorizedException("Token inválido");

        }

    }

}

