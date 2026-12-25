import {IsOptional, Length, IsNumber, IsString, IsPositive, IsInt } from "class-validator";

export class arrivalsData {

      // @IsNumber()
      // @IsPositive()
      // @IsInt()
      // id: number

      @IsString()
      img: string

      @IsString()
      name: string

      @IsString()
      line: string

      @IsNumber()
      @IsPositive()
      price: number

      @IsString()
      brand: string

      @IsString()
      @IsOptional()
      status?: string

      @IsNumber()
      @IsInt()
      stock: number

}

// solia ser una interface, chequear si el codigo funciona