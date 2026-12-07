import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { arrivalsData } from './catalogo/catalogo-dto.js';

@Injectable()
export class CatalogoService {

 private catalogueData: arrivalsData[] = [

      {id: 1, status: "VOLVIO", img: "produEx", name: "LP Works Lamborghini Huracan Coupe", line: "HW Mainline 2023", price: 19990.00, brand: "Hot Wheels", stock: 0 },
      {id: 2, status: "NUEVO", img: "produExB", name: "'18 Chevrolet Camaro SS", line: "HW Torque 2025", price: 14990.00, brand: "Hot Wheels", stock: 5},
      {id: 3, status: "NUEVO", img: "produExC", name: "'96 Porsche Carrera", line: "HW Nightburnerz 2024", price: 22990.00, brand: "Hot Wheels", stock: 5},
      {id: 4, status: "VOLVIO", img: "produExD", name: "Ferrari SF90 Stradale", line: "HW Factory Fresh 2026", price: 24990.00, brand: "Hot Wheels", stock: 5},
      {id: 5, status: "VOLVIO", img: "produEx", name: "LP Works Lamborghini Huracan Coupe", line: "HW Mainline 2023", price: 19990.00, brand: "Hot Wheels", stock: 0},
      {id: 6, status: "NUEVO", img: "produExB", name: "'18 Chevrolet Camaro SS", line: "HW Torque 2025", price: 14990.00, brand: "Hot Wheels", stock: 5},
      {id: 7, status: "NUEVO", img: "produExC", name: "'96 Porsche Carrera", line: "HW Nightburnerz 2024", price: 22990.00, brand: "Hot Wheels", stock: 0},
      {id: 8, status: "VOLVIO", img: "produExD", name: "Ferrari SF90 Stradale", line: "HW Factory Fresh 2026", price: 24990.00, brand: "Hot Wheels", stock: 5},
      {id: 9, status: "VOLVIO", img: "produEx", name: "LP Works Lamborghini Huracan Coupe", line: "HW Mainline 2023", price: 19990.00, brand: "Hot Wheels", stock: 5},
      {id: 10, status: "NUEVO", img: "produExB", name: "'18 Chevrolet Camaro SS", line: "HW Torque 2025", price: 14990.00, brand: "Hot Wheels", stock: 5},
      {id: 11, status: "NUEVO", img: "produExC", name: "'96 Porsche Carrera", line: "HW Nightburnerz 2024", price: 22990.00, brand: "MatchBox", stock: 0},
      {id: 12, status: "VOLVIO", img: "produExD", name: "Ferrari SF90 Stradale", line: "HW Factory Fresh 2026", price: 24990.00, brand: "Hot Wheels", stock: 5},
    
 ]

 getAllLimitedTo40(count: number) {

  let resultData: arrivalsData[] = []

  resultData = this.catalogueData.filter((data, index) => {if((index >= (40 * (count - 1))) && (index < (40 * count))) {return data}})

  if(!resultData.length) {

   throw new NotFoundException("No hay productos")

  }

    return resultData

 }

 getByFilterLimitedTo40(count: number, name?: string, line?: string, brand?: string) {

  if (!name && !line && !brand) {

    return this.getAllLimitedTo40(count)

  }  

  const filteredData: arrivalsData[] = this.catalogueData.filter((data) => {

        return (
            (!name || data.name.toLowerCase().includes(name.toLowerCase())) &&
            (!line || data.line.toLowerCase().includes(line.toLowerCase())) &&
            (!brand || data.brand.toLowerCase() === brand.toLowerCase())
        ) 

  })

  let resultData = filteredData.filter((data, index) => {if((index >= (40 * (count - 1))) && (index < (40 * count))) {return data}})

  if(!resultData.length) {

   throw new NotFoundException("No hay productos")

  }

    return resultData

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

 findById(id: number) {

   const productFound = this.catalogueData.find(data => data.id === id) 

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

   if(productToUpdate) {

     productToUpdate.img = body.img,
     productToUpdate.name = body.name,
     productToUpdate.line = body.line,
     productToUpdate.price = body.price,
     productToUpdate.brand = body.brand

   }

   return {message: "Profile Updated", finalProducts: this.catalogueData}

 }

}
