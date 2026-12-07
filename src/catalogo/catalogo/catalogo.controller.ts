import { Controller, Post, Put, Delete, Get, Body, Param, Query } from '@nestjs/common';
import { CatalogoService } from '../catalogo.service.js';
import { arrivalsData } from './catalogo-dto.js';

@Controller('catalogo')
export class CatalogoController {

 constructor(private catalogoService: CatalogoService) {}

 @Get()
 getAllLimitedTo40_Controller(@Query("Count") Count : number) {

  return this.catalogoService.getAllLimitedTo40(Count)

 }

 @Get("filter")
 getByFilterLimitedTo40_Controller(@Query("Count") Count: number, @Query("Name") Name?: string, @Query("Line") Line?: string, @Query("Brand") Brand?: string) {

  return this.catalogoService.getByFilterLimitedTo40(Count, Name, Line, Brand)

 }

 @Post()
 addCatalogue_Controller(@Body() body: arrivalsData) {

   return this.catalogoService.addCatalogue(body)

 }

 @Put()
 updateCatalogue_Controller(@Body() body: arrivalsData) {

   return this.catalogoService.updateCatalogue(body)

 }

 @Delete(":id")
 removeCatalogue_Controller(@Param("id") id: number) {

   return this.catalogoService.removeCatalogue(id)

 }

}
