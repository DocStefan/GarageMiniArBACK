import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { adminAuth } from '../../config/firebase-admin.js';

@Injectable()
export class RoleCheckGuard implements CanActivate {

     async canActivate(context: ExecutionContext): Promise<boolean> {

        const request = context.switchToHttp().getRequest();

        const authHeader = request.headers.authorization;

        const token = authHeader.split(" ")[1];

        const decodedToken = await adminAuth.verifyIdToken(token)
        
        const uid = decodedToken.uid
        
        const user = await adminAuth.getUser(uid);

        if (user.customClaims?.role !== "admin") {

         throw new ForbiddenException()

        }

        return true

     }


}
