import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateProductoDto {
@IsString()
@MinLength(1)
nombre: string;

@IsString()
@MinLength(1)
sku: string;

@IsOptional()
@IsString()
categoria?: string;
}