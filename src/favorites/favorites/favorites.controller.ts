import { Controller, Post, Delete, Body, Get, UseGuards, Headers, Query } from '@nestjs/common';
import { FavoritesService } from '../favorites.service.js';
import { favoritesData, favoriteGet } from './favorites-dto.js';
import { AuthGuardGuard } from '../../auth/auth-guard/auth-guard.guard.js';

@Controller('favorites')
export class FavoritesController {

 constructor(private favoritesService: FavoritesService) {}

 @UseGuards(AuthGuardGuard)
 @Get()
 getAllFavoritesByEmail_Controller(@Headers("Authorization") Authorization: string) {

  return this.favoritesService.getAllFavoritesByUID(Authorization)

 }

 @UseGuards(AuthGuardGuard)
 @Post()
 addToFavorite_Controller(@Headers("Authorization") Authorization: string, @Query("id") id: number)  {

  return this.favoritesService.addToFavorite(Authorization, id)

 }

 @UseGuards(AuthGuardGuard)
 @Delete()
 removeFavorite_Controller(@Headers("Authorization") Authorization: string, @Query("id") id: number) {

  return this.favoritesService.removeFavorite(Authorization, id)

 }

}
