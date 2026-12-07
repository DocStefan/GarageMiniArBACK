import { IsNumber, IsString, IsPositive, IsInt, IsEmail } from "class-validator";

export class favoritesData {
 
 @IsNumber()
 @IsInt()
 @IsPositive()   
 favoriteProductId: number

 @IsString()
 @IsEmail()
 favoriteEmail: string

}

export class favoriteGet {

 @IsString()
 @IsEmail()   
 email: string

}