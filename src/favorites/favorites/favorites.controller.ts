import { Controller, Post, Delete, Body, Get } from '@nestjs/common';
import { FavoritesService } from '../favorites.service.js';
import { favoritesData, favoriteGet } from './favorites-dto.js';

@Controller('favorites')
export class FavoritesController {

 constructor(private favoritesService: FavoritesService) {}

 @Get()
 getAllFavoritesByEmail_Controller(@Body() body: favoriteGet) {

  return this.favoritesService.getAllFavoritesByEmail(body.email)

 }


 @Post()
 addToFavorite_Controller(@Body() body: favoritesData)  {

  return this.favoritesService.addToFavorite(body.favoriteProductId, body.favoriteEmail)

 }

 @Delete()
 removeFavorite_Controller(@Body() body: favoritesData) {

  return this.favoritesService.removeFavorite(body.favoriteProductId, body.favoriteEmail)

 }

}
