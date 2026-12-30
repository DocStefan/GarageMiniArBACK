import { Injectable, ConflictException, NotFoundException, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { cartData } from './cart/cart-dto.js';
import { CatalogoService } from '../catalogo/catalogo.service.js';
import { arrivalsData } from '../catalogo/catalogo/catalogo-dto.js';
import { adminAuth } from '../config/firebase-admin.js';
import pool from '../config/db_connection.js';

@Injectable()
export class CartService {

constructor(private catalogoService: CatalogoService) {}

    async getAllCartProductsByUID(authorization: string) {

        try {

            const authHeader = authorization;

            const token = authHeader.split(" ")[1];

            const decodedToken = await adminAuth.verifyIdToken(token)

            const uid = decodedToken.uid

            const response = await pool.query(

                'SELECT catalogo.* FROM catalogo INNER JOIN carrito ON catalogo.id = carrito.productid WHERE carrito.useruid = $1',

                [uid]

            )

            return response.rows

        } catch (error) {

            throw new InternalServerErrorException()

        }

    }

    async addToCart(authorization: string, id: number, stock_wanted: number) {

        try {

            if(!Number.isInteger(Number(id)) ||  id <= 0 || !Number.isInteger(Number(stock_wanted)) || stock_wanted <= 0) { 

              throw new BadRequestException()

            }

            const authHeader = authorization;

            const token = authHeader.split(" ")[1];

            const decodedToken = await adminAuth.verifyIdToken(token)

            const uid = decodedToken.uid

            const response = await pool.query(

                'INSERT INTO carrito (useruid, productid, stockwanted) SELECT $1, c.id, $3 FROM catalogo c WHERE c.id = $2 AND $3 <= c.stock ON CONFLICT (useruid, productid) DO UPDATE SET stockwanted = EXCLUDED.stockwanted RETURNING *;',

                [uid, id, stock_wanted]

            )

            if (response.rowCount === 0) {

             throw new ConflictException('Stock insuficiente o producto inexistente')

            }         

            return {success: true, data: [response.rows[0].productid, response.rows[0].stockwanted]}

        } catch (error) {


            if (error instanceof ConflictException || error instanceof BadRequestException) {
                
                throw error 
            
            }

            throw new InternalServerErrorException()

        }


    }

    async removeCart(authorization : string, id : number) {

        try {

            if(!Number.isInteger(Number(id)) ||  id <= 0) { 

              throw new BadRequestException()

            }

            const authHeader = authorization;

            const token = authHeader.split(" ")[1];

            const decodedToken = await adminAuth.verifyIdToken(token)

            const uid = decodedToken.uid

            const response = await pool.query(

                'DELETE FROM carrito WHERE useruid = $1 AND productid = $2',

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
