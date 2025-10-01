/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, NotFoundException } from "@nestjs/common";
import { v4 as UuidV4 } from "uuid";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { Product } from "./entities/product.entity";

@Injectable()
export class ProductsService {
  private products: Product[] = [];

  create(createProductDto: CreateProductDto) {
    const { nombre, descripcion, precio } = createProductDto;
    const newProduct = new Product(UuidV4(), nombre, descripcion ?? "", precio);
    this.products.push(newProduct);
    return newProduct;
  }

  findAll() {
    return this.products;
  }

  findOne(id: string): Product | undefined {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return product;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    const { id: __, nombre, descripcion, precio } = updateProductDto;
    const product = this.findOne(id);
    product?.updateWith({ nombre, descripcion, precio });
    return product;
  }

  remove(id: string): Product | undefined {
    const product = this.findOne(id);
    this.products = this.products.filter((product) => product.id !== id);
    console.log(product);
    return product;
  }
}
