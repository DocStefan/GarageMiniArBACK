import { IsNumber, IsString, IsPositive, IsInt, IsEmail } from "class-validator";

export class cartData {
 
 @IsNumber()
 @IsInt()
 @IsPositive()   
 cartProductId: number

 @IsString()
 @IsEmail()
 cartEmail: string

}

export class cartGet {

 @IsString()
 @IsEmail()   
 email: string

}