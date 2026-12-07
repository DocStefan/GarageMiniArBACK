import { Controller, Post, Delete, Get, Body } from '@nestjs/common';
import { CartService } from '../cart.service.js';
import { cartData, cartGet } from './cart-dto.js';

@Controller('cart')
export class CartController {

 constructor(private cartService: CartService) {}

 @Get()
 getAllCartProductsByEmail_Controller(@Body() body: cartGet) {

  return this.cartService.getAllCartProductsByEmail(body.email)

 }


 @Post()
 addToCart_Controller(@Body() body: cartData)  {

  return this.cartService.addToCart(body.cartProductId, body.cartEmail)

 }

 @Delete()
 removeCart_Controller(@Body() body: cartData) {

  return this.cartService.removeCart(body.cartProductId, body.cartEmail)

 }

}
