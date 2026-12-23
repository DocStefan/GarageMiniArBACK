import { Injectable, ConflictException, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { arrivalsData } from './catalogo/catalogo-dto.js';
import pool from '../config/db_connection.js';

@Injectable()
export class CatalogoService {


private catalogueData: arrivalsData[] = [

      {id: 1, status: "VOLVIO", img: "produEx", name: "LP Works Lamborghini Huracan Coupe", line: "HW Mainline 2023", price: 19990.00, brand: "Lamborghini", stock: 0},
    {id: 2, status: "NUEVO", img: "produExB", name: "'18 Chevrolet Camaro SS", line: "HW Torque 2025", price: 14990.00, brand: "Chevrolet", stock: 5},
    {id: 3, status: "NUEVO", img: "produExC", name: "'96 Porsche Carrera", line: "HW Nightburnerz 2024", price: 22990.00, brand: "Porsche", stock: 5},
    {id: 4, status: "VOLVIO", img: "produExD", name: "Ferrari SF90 Stradale", line: "HW Factory Fresh 2026", price: 24990.00, brand: "Ferrari", stock: 5},
    {id: 5, status: "VOLVIO", img: "produEx", name: "LP Works Lamborghini Huracan Coupe", line: "HW Mainline 2023", price: 19990.00, brand: "Lamborghini", stock: 0},
    {id: 6, status: "NUEVO", img: "produExB", name: "'18 Chevrolet Camaro SS", line: "HW Torque 2025", price: 14990.00, brand: "Chevrolet", stock: 5},
    {id: 7, status: "NUEVO", img: "produExC", name: "'96 Porsche Carrera", line: "HW Nightburnerz 2024", price: 22990.00, brand: "Porsche", stock: 0},
    {id: 8, status: "VOLVIO", img: "produExD", name: "Ferrari SF90 Stradale", line: "HW Factory Fresh 2026", price: 24990.00, brand: "Ferrari", stock: 5},
    {id: 9, status: "VOLVIO", img: "produEx", name: "LP Works Lamborghini Huracan Coupe", line: "HW Mainline 2023", price: 19990.00, brand: "Lamborghini", stock: 5},
    {id: 10, status: "NUEVO", img: "produExB", name: "'18 Chevrolet Camaro SS", line: "HW Torque 2025", price: 14990.00, brand: "Chevrolet", stock: 5},
    {id: 11, status: "NUEVO", img: "produExC", name: "'96 Porsche Carrera", line: "HW Nightburnerz 2024", price: 22990.00, brand: "Porsche", stock: 0},
    {id: 12, status: "VOLVIO", img: "produExD", name: "Ferrari SF90 Stradale", line: "HW Factory Fresh 2026", price: 24990.00, brand: "Ferrari", stock: 5},

    {id: 13, status: "NUEVO", img: "produEx", name: "Lamborghini Revuelto", line: "HW Exotics 2025", price: 22990.00, brand: "Lamborghini", stock: 8},
    {id: 14, status: "NUEVO", img: "produExB", name: "Porsche 911 GT3", line: "HW Nightburnerz 2025", price: 21990.00, brand: "Porsche", stock: 3},
    {id: 15, status: "VOLVIO", img: "produExC", name: "McLaren F1", line: "HW Supercars 2024", price: 18990.00, brand: "McLaren", stock: 6},
    {id: 16, status: "NUEVO", img: "produExD", name: "Bugatti Chiron", line: "HW Exotics 2026", price: 25990.00, brand: "Bugatti", stock: 4},
    {id: 17, status: "NUEVO", img: "produEx", name: "Toyota GR Supra", line: "HW J-Imports 2025", price: 16990.00, brand: "Toyota", stock: 7},
    {id: 18, status: "VOLVIO", img: "produExB", name: "Nissan Skyline GT-R R34", line: "HW J-Imports 2024", price: 24990.00, brand: "Nissan", stock: 0},
    {id: 19, status: "NUEVO", img: "produExC", name: "Ford Mustang GTD", line: "HW Muscle Mania 2026", price: 19990.00, brand: "Ford", stock: 5},
    {id: 20, status: "NUEVO", img: "produExD", name: "Dodge Challenger SRT Hellcat", line: "HW Muscle Mania 2025", price: 17990.00, brand: "Dodge", stock: 9},

    {id: 21, status: "VOLVIO", img: "produEx", name: "Audi R8 Spyder", line: "HW Factory Fresh 2024", price: 18990.00, brand: "Audi", stock: 2},
    {id: 22, status: "NUEVO", img: "produExB", name: "Mercedes-AMG GT", line: "HW Factory Fresh 2025", price: 19990.00, brand: "Mercedes-Benz", stock: 5},
    {id: 23, status: "NUEVO", img: "produExC", name: "BMW M3 E46", line: "HW BMW 2026", price: 22990.00, brand: "BMW", stock: 3},
    {id: 24, status: "VOLVIO", img: "produExD", name: "Honda Civic Type R", line: "HW J-Imports 2025", price: 16990.00, brand: "Honda", stock: 0},
    {id: 25, status: "NUEVO", img: "produEx", name: "Mazda RX-7 FD", line: "HW J-Imports 2024", price: 18990.00, brand: "Mazda", stock: 6},
    {id: 26, status: "NUEVO", img: "produExB", name: "Nissan Silvia S15", line: "HW Drift 2026", price: 17990.00, brand: "Nissan", stock: 4},
    {id: 27, status: "VOLVIO", img: "produExC", name: "Ford GT40", line: "HW Race Day 2025", price: 21990.00, brand: "Ford", stock: 7},
    {id: 28, status: "NUEVO", img: "produExD", name: "Chevrolet Corvette C8", line: "HW Factory Fresh 2026", price: 19990.00, brand: "Chevrolet", stock: 5},
    {id: 29, status: "NUEVO", img: "produEx", name: "Dodge Viper GTS", line: "HW Then and Now 2024", price: 15990.00, brand: "Dodge", stock: 2},
    {id: 30, status: "VOLVIO", img: "produExB", name: "Porsche 918 Spyder", line: "HW Exotics 2025", price: 23990.00, brand: "Porsche", stock: 0},

    {id: 31, status: "NUEVO", img: "produExC", name: "Lamborghini Aventador SV", line: "HW Exotics 2024", price: 21990.00, brand: "Lamborghini", stock: 8},
    {id: 32, status: "NUEVO", img: "produExD", name: "McLaren P1", line: "HW Supercars 2025", price: 24990.00, brand: "McLaren", stock: 3},
    {id: 33, status: "VOLVIO", img: "produEx", name: "Pagani Huayra", line: "HW Exotics 2026", price: 25990.00, brand: "Pagani", stock: 5},
    {id: 34, status: "NUEVO", img: "produExB", name: "Koenigsegg Jesko", line: "HW Exotics 2025", price: 24990.00, brand: "Koenigsegg", stock: 4},
    {id: 35, status: "NUEVO", img: "produExC", name: "Aston Martin Vantage", line: "HW Factory Fresh 2024", price: 18990.00, brand: "Aston Martin", stock: 6},
    {id: 36, status: "VOLVIO", img: "produExD", name: "Ford Shelby GT500", line: "HW Muscle Mania 2025", price: 17990.00, brand: "Ford", stock: 0},
    {id: 37, status: "NUEVO", img: "produEx", name: "Chevrolet Camaro ZL1", line: "HW Torque 2026", price: 16990.00, brand: "Chevrolet", stock: 5},
    {id: 38, status: "NUEVO", img: "produExB", name: "Dodge Charger SRT", line: "HW Muscle Mania 2024", price: 15990.00, brand: "Dodge", stock: 7},
    {id: 39, status: "VOLVIO", img: "produExC", name: "Volkswagen Golf GTI", line: "HW Compact Kings 2025", price: 14990.00, brand: "Volkswagen", stock: 2},
    {id: 40, status: "NUEVO", img: "produExD", name: "Subaru WRX STI", line: "HW Rally 2026", price: 17990.00, brand: "Subaru", stock: 4},

    {id: 41, status: "NUEVO", img: "produEx", name: "Toyota AE86 Sprinter Trueno", line: "HW J-Imports 2025", price: 19990.00, brand: "Toyota", stock: 5},
    {id: 42, status: "VOLVIO", img: "produExB", name: "Nissan 300ZX Twin Turbo", line: "HW J-Imports 2024", price: 18990.00, brand: "Nissan", stock: 0},
    {id: 43, status: "NUEVO", img: "produExC", name: "Mitsubishi Lancer Evolution IX", line: "HW Rally 2025", price: 17990.00, brand: "Mitsubishi", stock: 6},
    {id: 44, status: "NUEVO", img: "produExD", name: "Honda NSX", line: "HW J-Imports 2026", price: 20990.00, brand: "Honda", stock: 3},
    {id: 45, status: "VOLVIO", img: "produEx", name: "Mazda MX-5 Miata", line: "HW Roadsters 2024", price: 15990.00, brand: "Mazda", stock: 5},
    {id: 46, status: "NUEVO", img: "produExB", name: "Porsche 911 Carrera RS", line: "HW Porsche 2025", price: 23990.00, brand: "Porsche", stock: 8},
    {id: 47, status: "NUEVO", img: "produExC", name: "BMW M4 Competition", line: "HW BMW 2026", price: 19990.00, brand: "BMW", stock: 2},
    {id: 48, status: "VOLVIO", img: "produExD", name: "Mercedes-Benz 190E", line: "HW Mercedes-Benz 2025", price: 18990.00, brand: "Mercedes-Benz", stock: 0},
    {id: 49, status: "NUEVO", img: "produEx", name: "Audi RS6 Avant", line: "HW Wagon 2026", price: 21990.00, brand: "Audi", stock: 4},
    {id: 50, status: "NUEVO", img: "produExB", name: "Volkswagen T1 Panel Bus", line: "HW Vans 2024", price: 14990.00, brand: "Volkswagen", stock: 7},

    {id: 51, status: "VOLVIO", img: "produExC", name: "Ford Mustang Mach-E 1400", line: "HW Green Speed 2025", price: 19990.00, brand: "Ford", stock: 3},
    {id: 52, status: "NUEVO", img: "produExD", name: "Tesla Model S", line: "HW Green Speed 2024", price: 17990.00, brand: "Tesla", stock: 5},
    {id: 53, status: "NUEVO", img: "produEx", name: "Rimac Nevera", line: "HW Exotics 2026", price: 24990.00, brand: "Rimac", stock: 2},
    {id: 54, status: "VOLVIO", img: "produExB", name: "Lotus Emira", line: "HW Factory Fresh 2025", price: 18990.00, brand: "Lotus", stock: 0},
    {id: 55, status: "NUEVO", img: "produExC", name: "Jaguar F-Type", line: "HW Factory Fresh 2024", price: 17990.00, brand: "Jaguar", stock: 6},
    {id: 56, status: "NUEVO", img: "produExD", name: "Alfa Romeo Giulia", line: "HW European 2025", price: 18990.00, brand: "Alfa Romeo", stock: 4},
    {id: 57, status: "VOLVIO", img: "produEx", name: "Lamborghini Sian FKP 37", line: "HW Exotics 2026", price: 25990.00, brand: "Lamborghini", stock: 5},
    {id: 58, status: "NUEVO", img: "produExB", name: "Ferrari 458 Italia", line: "HW Ferrari 2024", price: 24990.00, brand: "Ferrari", stock: 0},
    {id: 59, status: "NUEVO", img: "produExC", name: "Ferrari F40 Competizione", line: "HW Ferrari 2025", price: 26990.00, brand: "Ferrari", stock: 3},
    {id: 60, status: "VOLVIO", img: "produExD", name: "Ferrari 812 Competizione", line: "HW Ferrari 2026", price: 27990.00, brand: "Ferrari", stock: 5},

    {id: 61, status: "NUEVO", img: "produEx", name: "Ford Bronco R", line: "HW Baja Blazers 2025", price: 16990.00, brand: "Ford", stock: 7},
    {id: 62, status: "NUEVO", img: "produExB", name: "Jeep Wrangler", line: "HW Mud Studs 2024", price: 15990.00, brand: "Jeep", stock: 4},
    {id: 63, status: "VOLVIO", img: "produExC", name: "Land Rover Defender 90", line: "HW Mud Studs 2026", price: 17990.00, brand: "Land Rover", stock: 0},
    {id: 64, status: "NUEVO", img: "produExD", name: "Toyota Land Cruiser", line: "HW Off-Road 2025", price: 18990.00, brand: "Toyota", stock: 5},
    {id: 65, status: "NUEVO", img: "produEx", name: "Mercedes-Benz G-Class", line: "HW Off-Road 2024", price: 19990.00, brand: "Mercedes-Benz", stock: 3},
    {id: 66, status: "VOLVIO", img: "produExB", name: "Ford F-150 Raptor", line: "HW Trucks 2025", price: 16990.00, brand: "Ford", stock: 6},
    {id: 67, status: "NUEVO", img: "produExC", name: "Chevrolet Silverado", line: "HW Trucks 2026", price: 15990.00, brand: "Chevrolet", stock: 2},
    {id: 68, status: "NUEVO", img: "produExD", name: "Ram 1500 Rebel", line: "HW Trucks 2025", price: 17990.00, brand: "Ram", stock: 5},
    {id: 69, status: "VOLVIO", img: "produEx", name: "GMC Hummer EV", line: "HW Green Speed 2026", price: 18990.00, brand: "GMC", stock: 0},
    {id: 70, status: "NUEVO", img: "produExB", name: "Volkswagen ID Buzz", line: "HW Vans 2025", price: 16990.00, brand: "Volkswagen", stock: 4},

    {id: 71, status: "NUEVO", img: "produExC", name: "McLaren Senna", line: "HW Supercars 2025", price: 23990.00, brand: "McLaren", stock: 5},
    {id: 72, status: "VOLVIO", img: "produExD", name: "Bugatti Bolide", line: "HW Exotics 2026", price: 26990.00, brand: "Bugatti", stock: 3},
    {id: 73, status: "NUEVO", img: "produEx", name: "Pagani Zonda R", line: "HW Exotics 2024", price: 24990.00, brand: "Pagani", stock: 7},
    {id: 74, status: "NUEVO", img: "produExB", name: "Lamborghini Countach LPI 800-4", line: "HW Exotics 2025", price: 25990.00, brand: "Lamborghini", stock: 0},
    {id: 75, status: "VOLVIO", img: "produExC", name: "Porsche 911 GT2 RS", line: "HW Porsche 2026", price: 23990.00, brand: "Porsche", stock: 5},
    {id: 76, status: "NUEVO", img: "produExD", name: "Ford GT", line: "HW Race Day 2024", price: 21990.00, brand: "Ford", stock: 4},
    {id: 77, status: "NUEVO", img: "produEx", name: "Chevrolet Corvette Z06", line: "HW Factory Fresh 2025", price: 20990.00, brand: "Chevrolet", stock: 6},
    {id: 78, status: "VOLVIO", img: "produExB", name: "Dodge Charger Daytona", line: "HW Muscle Mania 2026", price: 18990.00, brand: "Dodge", stock: 0},
    {id: 79, status: "NUEVO", img: "produExC", name: "Nissan Z", line: "HW J-Imports 2025", price: 17990.00, brand: "Nissan", stock: 8},
    {id: 80, status: "NUEVO", img: "produExD", name: "Toyota GR86", line: "HW J-Imports 2026", price: 16990.00, brand: "Toyota", stock: 5},
    {id: 81, status: "NUEVO", img: "produExD", name: "Chevrolet Silverado", line: "HW J-Imports 2026", price: 16990.00, brand: "Chevrolet", stock: 5},

].sort((a, b) => Number(a.stock <= 0) - Number(b.stock <= 0))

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

 addCatalogue(body: arrivalsData) {

     const idExisting = this.catalogueData.find(data => data.id === body.id )

     if (idExisting) {throw new ConflictException("ID del producto ya en uso")}

     this.catalogueData.push(body)

     return {AddedProduct: body, finalCatalogue: this.catalogueData}

 }

 removeCatalogue(id: number) {

     const catalogueToBeDeleted = this.catalogueData.findIndex(data => data.id === Number(id))

     if (catalogueToBeDeleted === -1) {

       throw new NotFoundException("No existe ningun producto con la id ingresada")

     }

     const catalogueToBeDeletedData = this.catalogueData[catalogueToBeDeleted]

     this.catalogueData.splice(catalogueToBeDeleted, 1)

     return {DeletedProduct: catalogueToBeDeletedData, finalProducts: this.catalogueData}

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

  const favoritesFound = this.catalogueData.filter((data) => ids.includes(data.id) )

     if (!favoritesFound.length) {

     throw new NotFoundException(`No se encontraron los favoritos en el catalogo`)

   }

   return favoritesFound

 }

  findByIdForCart(ids: number[]) {

  const cartFound = this.catalogueData.filter((data) => ids.includes(data.id) && data.stock > 0 )

     if (!cartFound.length) {

     throw new NotFoundException(`No se encontraron los productos del carrito`)

   }

   return cartFound

 }

 updateCatalogue(body: arrivalsData) {

   const productToUpdate = this.findById(body.id)

  //  if(productToUpdate) {

  //    productToUpdate.img = body.img,
  //    productToUpdate.name = body.name,
  //    productToUpdate.line = body.line,
  //    productToUpdate.price = body.price,
  //    productToUpdate.brand = body.brand

  //  }

   return {message: "Profile Updated", finalProducts: this.catalogueData}

 }

}
