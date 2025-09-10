import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsPositive, IsString } from "class-validator";

export class CreateProductDto {
  @IsString()
  nombre: string;
  @IsString()
  @IsOptional()
  descripcion?: string; // El signo de interrogación indica que es opcional o que puede ser undefined
  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  precio: number;
}
