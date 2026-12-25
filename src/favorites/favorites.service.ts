import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { favoritesData } from './favorites/favorites-dto.js';
import { CatalogoService } from '../catalogo/catalogo.service.js';
import { arrivalsData } from '../catalogo/catalogo/catalogo-dto.js';

@Injectable()
export class FavoritesService {

    constructor(private catalogoService: CatalogoService) {}
    
    private favoriteContainer: favoritesData[] = [

        {
            favoriteProductId: 1,
            favoriteEmail: "usuario1@gmail.com"
        },
        {
            favoriteProductId: 2,
            favoriteEmail: "usuario2@gmail.com"
        },
        {
            favoriteProductId: 3,
            favoriteEmail: "usuario1@gmail.com"
        },
        {
            favoriteProductId: 4,
            favoriteEmail: "usuario3@hotmail.com"
        },
        {
            favoriteProductId: 5,
            favoriteEmail: "usuario4@gmail.com"
        },
        {
            favoriteProductId: 6,
            favoriteEmail: "usuario2@gmail.com"
        }

    ]

    getAllFavoritesByEmail(email: string) {

      let selectedFavorites: number[] = this.favoriteContainer.filter(data => data.favoriteEmail === email).map(data => data.favoriteProductId)

      if(!selectedFavorites.length) {

         throw new NotFoundException("No hay favoritos")

      }

    //   let favoritesFromCatalogue: arrivalsData[] = this.catalogoService.findByIdForFavorites(selectedFavorites)
      
    //   return favoritesFromCatalogue

    }

    addToFavorite(id: number, email: string) {

       let productToAddToFavorite = this.catalogoService.findById(id)

    //    if(this.favoriteContainer.some((data) => data.favoriteProductId === productToAddToFavorite.id && data.favoriteEmail === email)) {

    //     throw new ConflictException("Producto ya en favoritos")

    //    }

    //    this.favoriteContainer.push({favoriteProductId: productToAddToFavorite.id, favoriteEmail: email})

    //    return {favoriteProductAddedID: {favoriteProductId: productToAddToFavorite.id, favoriteEmail: email}, FinalFavorites: this.favoriteContainer }

    }

    removeFavorite(id: number, email: string) {

     let productToRemoveFavorite = this.favoriteContainer.findIndex(data => data.favoriteProductId === id && data.favoriteEmail === email)

     let productToRemoveFavoriteData = this.favoriteContainer[productToRemoveFavorite]   

     if (productToRemoveFavorite === -1) {throw new NotFoundException("No se encontro el favorito a eliminar")}

     this.favoriteContainer.splice(productToRemoveFavorite, 1)

     return {RemovedFavorite: productToRemoveFavoriteData, FinalFavorites: this.favoriteContainer}

    }

}
