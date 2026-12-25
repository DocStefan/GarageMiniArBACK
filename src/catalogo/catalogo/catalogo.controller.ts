import { Controller, Post, Put, Delete, Get, Body, Param, Query, UseGuards } from '@nestjs/common';
import { CatalogoService } from '../catalogo.service.js';
import { arrivalsData } from './catalogo-dto.js';
import { AuthGuardGuard } from '../../auth/auth-guard/auth-guard.guard.js';

@Controller('catalogo')
export class CatalogoController {

 constructor(private catalogoService: CatalogoService) {}
 
//  @UseGuards(AuthGuardGuard) de esta forma se verifica y usa el token firebase -------------------

 @Get()
 getAllLimitedTo40_Controller(@Query("Count") Count : string, @Query("Name") Name?: string, @Query("Line") Line?: string[], @Query("Brand") Brand?: string[]) {

  return this.catalogoService.getAllLimitedTo40(Count, Name, Line, Brand)

 }

//  @Get("filter")
//  getByFilterLimitedTo40_Controller(@Query("Count") Count: string, @Query("Name") Name?: string, @Query("Line") Line?: string, @Query("Brand") Brand?: string) {

//   return this.catalogoService.getByFilterLimitedTo40(Count, Name, Line, Brand)

//  }

 @Get("filterData")
 getFilterData_Controller() {

  return this.catalogoService.getFilterData()

 }

 @Get("productPage")
 findById_Controller(@Query("id") id: number) {

  return this.catalogoService.findById(id)

 }

 @Post()
 addCatalogue_Controller(@Body() body: arrivalsData) {

   return this.catalogoService.addCatalogue(body)

 }

 @Put()
 updateCatalogue_Controller(@Body() body: arrivalsData, @Query("id") id: number) {

   return this.catalogoService.updateCatalogue(body, id)

 }

 @Delete(":id")
 removeCatalogue_Controller(@Param("id") id: number) {

   return this.catalogoService.removeCatalogue(id)

 }

}
