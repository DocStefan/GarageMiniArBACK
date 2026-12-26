import { ConflictException, Injectable } from '@nestjs/common';
import { getAuth } from 'firebase-admin/auth';
import 'dotenv/config';
import { adminAuth } from '../config/firebase-admin.js';

@Injectable()
export class RolesManagerService {

 async setAdminOrUser(authorization: string) {

  const token = authorization.split(" ")[1]
  
  const decodedToken = await adminAuth.verifyIdToken(token)

  const uid = decodedToken.uid

  const user = await adminAuth.getUser(uid);

  if (user.customClaims?.role !== undefined) {

      throw new ConflictException("Rol ya asignado")

    }

  if (uid === process.env.ADMIN1)  {

    await getAuth().setCustomUserClaims(uid, {
      role: 'admin'
    })

    console.log(`Rol admin asignado a ${uid}`)

  } else {

    await getAuth().setCustomUserClaims(uid, {
      role: 'user'
    })

    console.log(`Rol usuario asignado a ${uid}`)

  }

  return true

}

}
