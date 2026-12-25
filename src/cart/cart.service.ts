import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { cartData } from './cart/cart-dto.js';
import { CatalogoService } from '../catalogo/catalogo.service.js';
import { arrivalsData } from '../catalogo/catalogo/catalogo-dto.js';

@Injectable()
export class CartService {

constructor(private catalogoService: CatalogoService) {}
    
    private cartContainer: cartData[] = [

        {
            cartProductId: 1,
            cartEmail: "usuario1@gmail.com"
        },
        {
            cartProductId: 2,
            cartEmail: "usuario2@gmail.com"
        },
        {
            cartProductId: 3,
            cartEmail: "usuario1@gmail.com"
        },
        {
            cartProductId: 4,
            cartEmail: "usuario3@hotmail.com"
        },
        {
            cartProductId: 5,
            cartEmail: "usuario4@gmail.com"
        },
        {
            cartProductId: 6,
            cartEmail: "usuario2@gmail.com"
        }

    ]

    getAllCartProductsByEmail(email: string) {

      let selectedCart: number[] = this.cartContainer.filter(data => data.cartEmail === email).map(data => data.cartProductId)

      if(!selectedCart.length) {

         throw new NotFoundException("No hay productos en el carrito")

      }

    //   let cartFromCatalogue: arrivalsData[] = this.catalogoService.findByIdForCart(selectedCart)
      
    //   return cartFromCatalogue

    }

    addToCart(id: number, email: string) {

       let productToAddToCart = this.catalogoService.findById(id)

    //    if(this.cartContainer.some((data) => data.cartProductId === productToAddToCart.id && data.cartEmail === email)) {

    //     throw new ConflictException("Producto ya en el carrito")

    //    }

    //    this.cartContainer.push({cartProductId: productToAddToCart.id, cartEmail: email})

    //    return {cartProductAddedID: {cartProductId: productToAddToCart.id, cartEmail: email}, FinalFavorites: this.cartContainer }

    }

    removeCart(id: number, email: string) {

     let productToRemoveCart = this.cartContainer.findIndex(data => data.cartProductId === id && data.cartEmail === email)

     let productToRemoveCartData = this.cartContainer[productToRemoveCart]   

     if (productToRemoveCart === -1) {throw new NotFoundException("No se encontro el producto del carrito a eliminar")}

     this.cartContainer.splice(productToRemoveCart, 1)

     return {RemovedCart: productToRemoveCartData, FinalCart: this.cartContainer}

    }

}
