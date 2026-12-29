import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CatalogoService } from '../catalogo/catalogo.service.js';
import { adminAuth } from '../config/firebase-admin.js';
import pool from '../config/db_connection.js';

@Injectable()
export class FavoritesService {

    constructor(private catalogoService: CatalogoService) { }

    async getAllFavoritesByUID(authorization: string) {

        try {

            const authHeader = authorization;

            const token = authHeader.split(" ")[1];

            const decodedToken = await adminAuth.verifyIdToken(token)

            const uid = decodedToken.uid

            const response = await pool.query(

                'SELECT catalogo.* FROM catalogo INNER JOIN favoritos ON catalogo.id = favoritos.productid WHERE favoritos.useruid = $1',

                [uid]

            )

            return response.rows

        } catch (error) {

            throw new InternalServerErrorException()

        }

    }

    async addToFavorite(authorization: string, id: number) {

        try {

            if(!Number.isInteger(Number(id)) ||  id <= 0) { 

              throw new BadRequestException()

            }

            const authHeader = authorization;

            const token = authHeader.split(" ")[1];

            const decodedToken = await adminAuth.verifyIdToken(token)

            const uid = decodedToken.uid

            const response = await pool.query(

                'INSERT INTO favoritos (useruid, productid) VALUES ($1, $2) RETURNING *',

                [uid, id]

            )

            return { success: true, data: response.rows[0].id }

        } catch (error) {

            if (error instanceof Error && 'code' in error) {

                if (error.code === '23505') {

                    throw new ConflictException('El producto ya está en favoritos')

                }

                if (error.code === '23503') {

                    throw new NotFoundException('El producto no existe')

                }

            }

            if(error instanceof BadRequestException) {

              throw error

            }

            throw new InternalServerErrorException()

        }

    }

    async removeFavorite(authorization: string, id: number) {

        try {

            if(!Number.isInteger(Number(id)) ||  id <= 0) { 

              throw new BadRequestException()

            }

            const authHeader = authorization;

            const token = authHeader.split(" ")[1];

            const decodedToken = await adminAuth.verifyIdToken(token)

            const uid = decodedToken.uid

            const response = await pool.query(

                'DELETE FROM favoritos WHERE useruid = $1 AND productid = $2',

                [uid, id]

            )

            if (response.rowCount === 0) {

                throw new NotFoundException()

            }

            return { success: true }

        } catch (error) {

            if (error instanceof NotFoundException || error instanceof BadRequestException) {

                throw error

            }

            throw new InternalServerErrorException()

        }

    }

}
