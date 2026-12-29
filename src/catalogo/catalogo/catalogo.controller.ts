import { Controller, Post, Put, Delete, Get, Body, Param, Query, UseGuards } from '@nestjs/common';
import { CatalogoService } from '../catalogo.service.js';
import { arrivalsData } from './catalogo-dto.js';
import { AuthGuardGuard } from '../../auth/auth-guard/auth-guard.guard.js';
import { RoleCheckGuard } from '../../role-check/role-check/role-check.guard.js';

@Controller('catalogo')
export class CatalogoController {

 constructor(private catalogoService: CatalogoService) {}
 
//  @UseGuards(AuthGuardGuard) de esta forma se verifica y usa el token firebase -------------------
//  @UseGuards(RoleCheckGuard) verifica si se tiene el rol adecuado para la operacion  -------------------

 @Get()
 getAllLimitedTo40_Controller(@Query("Count") Count : string, @Query("Name") Name?: string, @Query("Line") Line?: string[], @Query("Brand") Brand?: string[]) {

  return this.catalogoService.getAllLimitedTo40(Count, Name, Line, Brand)

 }

 @Get("filterData")
 getFilterData_Controller() {

  return this.catalogoService.getFilterData()

 }

 @Get("productPage")
 findById_Controller(@Query("id") id: number) {

  return this.catalogoService.findById(id)

 }

 @Get("arrivals")
 GetLast4ItemsWithStock_Controller() {

  return this.catalogoService.GetLast4ItemsWithStock()

 }

 @UseGuards(AuthGuardGuard, RoleCheckGuard)
 @Post()
 addCatalogue_Controller(@Body() body: arrivalsData) {

   return this.catalogoService.addCatalogue(body)

 }

 @UseGuards(AuthGuardGuard, RoleCheckGuard)
 @Put()
 updateCatalogue_Controller(@Body() body: arrivalsData, @Query("id") id: number) {

   return this.catalogoService.updateCatalogue(body, id)

 }

 @UseGuards(AuthGuardGuard, RoleCheckGuard)
 @Delete(":id")
 removeCatalogue_Controller(@Param("id") id: number) {

   return this.catalogoService.removeCatalogue(id)

 }

}
