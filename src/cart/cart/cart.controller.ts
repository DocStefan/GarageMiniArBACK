import { Controller, Post, Delete, Get, Body, Headers, UseGuards, Query } from '@nestjs/common';
import { CartService } from '../cart.service.js';
import { cartData, cartGet } from './cart-dto.js';
import { AuthGuardGuard } from '../../auth/auth-guard/auth-guard.guard.js';

@Controller('cart')
export class CartController {

 constructor(private cartService: CartService) {}

 @UseGuards(AuthGuardGuard)
 @Get()
 getAllCartProductsByUID_Controller(@Headers("Authorization") Authorization: string) {

  return this.cartService.getAllCartProductsByUID(Authorization)

 }

 @UseGuards(AuthGuardGuard)
 @Post()
 addToCart_Controller(@Headers("Authorization") Authorization : string, @Body() body : {id : number, stock_wanted: number})  {

  return this.cartService.addToCart(Authorization, body.id, body.stock_wanted)

 }

 @UseGuards(AuthGuardGuard)
 @Delete()
 removeCart_Controller(@Headers("Authorization") Authorization: string, @Query("id") id: number) {

  return this.cartService.removeCart(Authorization, id)

 }

}
