import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { ProductsService } from "./products.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

@Controller("products") // Ruta base para el controlador de productos
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    // return this.productsService.create(createProductDto);
    console.log({ createProductDto });
    return createProductDto;
  }

  /**
   * IsOptional, IsString, IsNotEmpty, IsNumber, Min, Max, IsPositive, IsNegative, IsBoolean, IsDate, IsArray, IsEnum, IsUUID, Length, MinLength, MaxLength, Matches, IsEmail,    IsUrl, IsPhoneNumber, ValidateIf
   * npm i class-validator class-transformer
   */

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.productsService.findOne(+id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.productsService.remove(+id);
  }
}
