import { Injectable, ConflictException, NotFoundException, InternalServerErrorException, BadRequestException, HttpException } from '@nestjs/common';
import { arrivalsData } from './catalogo/catalogo-dto.js';
import pool from '../config/db_connection.js';

@Injectable()
export class CatalogoService {

 async getAllLimitedTo40(count: string, name?: string, line?: string[], brand?: string[]) {

  const countSQL = 40 * (Number(count) - 1) 

  if (!name && !line && !brand) {

    try {

      const response = await pool.query(

        'SELECT * FROM catalogo ORDER BY CASE WHEN stock = 0 THEN 1 ELSE 0 END ASC, id ASC LIMIT 40 OFFSET $1',

        [countSQL]
          
      )

      const responseMax = await pool.query(

       'SELECT COUNT(*) FROM catalogo'

      )

      return {products: response.rows, productsMax: Number(responseMax.rows[0].count)}

    } catch(error) {

      throw new InternalServerErrorException()
      
    }

  }  else {

    const brands = brand ? (Array.isArray(brand) ? brand : [brand]) : []
    const lines = line ? (Array.isArray(line) ? line : [line]) : []

    try {

      const response = await pool.query(

        `SELECT * FROM catalogo WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%') AND (COALESCE(array_length($2::text[], 1), 0) = 0 OR EXISTS (SELECT 1 FROM unnest($2::text[]) AS item WHERE line ILIKE '%' || item || '%')) AND (COALESCE(array_length($3::text[], 1), 0) = 0 OR EXISTS (SELECT 1 FROM unnest($3::text[]) AS item WHERE brand ILIKE '%' || item || '%')) ORDER BY CASE WHEN stock = 0 THEN 1 ELSE 0 END ASC, id ASC LIMIT 40 OFFSET $4`,
  
        [name || null, lines || [], brands || [], countSQL]

      )

      const responseMax = await pool.query(

        `SELECT COUNT(*) FROM catalogo WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%') AND (COALESCE(array_length($2::text[], 1), 0) = 0 OR EXISTS (SELECT 1 FROM unnest($2::text[]) AS item WHERE line ILIKE '%' || item || '%')) AND (COALESCE(array_length($3::text[], 1), 0) = 0 OR EXISTS (SELECT 1 FROM unnest($3::text[]) AS item WHERE brand ILIKE '%' || item || '%'))`,
  
        [name || null, lines || [], brands || []]

      )

      return {products: response.rows, productsMax: Number(responseMax.rows[0].count)}

    } catch(error) {

      throw new InternalServerErrorException()

    }

  }

 }

 async getFilterData() {

   let filterData : {lines: string[], brands: string[]} = {lines: [], brands: []}

   try {

    const responseLines = await pool.query(

     'SELECT DISTINCT line FROM catalogo ORDER BY line ASC'

    )

    const responseBrands = await pool.query(

      'SELECT DISTINCT brand FROM catalogo ORDER BY brand ASC'

    )

    filterData.lines = responseLines.rows.map(data => data.line)
    filterData.brands = responseBrands.rows.map(data => data.brand)

   } catch(error) {

    throw new InternalServerErrorException()

   }

   return filterData

 }

 async addCatalogue(body: arrivalsData) {

  try {

   if(body.name && body.line && body.brand && body.stock && body.price && body.img && Number.isInteger(body.stock) && body.stock >= 0 && body.price > 0) {

   const response = await pool.query(

    'INSERT INTO catalogo (name, line, brand, stock, price, img) VALUES ($1, $2, $3, $4, $5, $6)',
    
    [body.name, body.line, body.brand, body.stock, body.price, body.img]

   )

   } else {

    throw new BadRequestException()

   }

  } catch(error) {

    if(error instanceof HttpException) {

    throw error
      
    }

    throw new InternalServerErrorException()

  }

  return {AddedProduct: body, success: true}

 }

 async removeCatalogue(id: number) {

  try {
      
    const idSQL = Number(id) 

    if(Number.isInteger(idSQL) && idSQL > 0) {

      const response = await pool.query(

        'DELETE FROM catalogo WHERE id = $1 RETURNING *',
 
        [idSQL]

      )

      if(response.rowCount === 0) {

         throw new NotFoundException()

      }

      return {success: true, data: response.rows[0]}

    } else {

       throw new BadRequestException()

    }

  } catch(error) {

     if(error instanceof NotFoundException) {

       throw error

     }

     if(error instanceof BadRequestException) {

       throw error

     }

     throw new InternalServerErrorException()

  }

 }

 async findById(id: number) {

  let productFound = null

  try {

    const response = await pool.query(

      'SELECT * FROM catalogo WHERE id = $1',

      [id]

    )

    productFound = response.rows[0]

  } catch(error) {

    throw new InternalServerErrorException()

  }

   if (!productFound) {

     throw new NotFoundException(`No se encontro un producto con id ${id}`)

   }

   return productFound

 }

 findByIdForFavorites(ids: number[]) {

  // const favoritesFound = this.catalogueData.filter((data) => ids.includes(data.id) )

  //    if (!favoritesFound.length) {

  //    throw new NotFoundException(`No se encontraron los favoritos en el catalogo`)

  //  }

  //  return favoritesFound

 }

  findByIdForCart(ids: number[]) {

  // const cartFound = this.catalogueData.filter((data) => ids.includes(data.id) && data.stock > 0 )

  //    if (!cartFound.length) {

  //    throw new NotFoundException(`No se encontraron los productos del carrito`)

  //  }

  //  return cartFound

 }

 async updateCatalogue(body: arrivalsData, id: number) {

  try {

   if(body.stock && (!Number.isInteger(body.stock) || body.stock <= 0)) {throw new BadRequestException("mal stock")}

   if(body.price && body.price <= 0) {throw new BadRequestException("mal precio")}

   let idSQL = Number(id)

   if(!Number.isInteger(idSQL) || idSQL <= 0) {throw new BadRequestException("mal id")}

    const response = await pool.query(

      'UPDATE catalogo SET name = COALESCE($1, name), line = COALESCE($2, line), brand = COALESCE($3, brand), stock = COALESCE($4, stock), price = COALESCE($5, price), img = COALESCE($6, img) WHERE id = $7 RETURNING *',

      [body.name, body.line, body.brand, body.stock, body.price, body.img, idSQL]

      // cuando envie un update que no update todos los valores se debe enviar los antiguos para volver a ponerse (ej: se cambia solo name; se envia name + todo los valores previos)

    )

    if(response.rowCount === 0) {throw new NotFoundException()}

   return {message: "Profile Updated", finalProduct: response.rows[0]}

  } catch(error) {

    if(error instanceof HttpException || error instanceof NotFoundException) {throw error}

    console.log(error)

    throw new InternalServerErrorException()

  }

 }

 async GetLast4ItemsWithStock() {

   try {

    const response = await pool.query(

      'SELECT * FROM catalogo WHERE stock > 0 ORDER BY id DESC LIMIT 4'

    )

    return response.rows

   } catch(error) {

     throw new InternalServerErrorException()

   }

 }

}
