import { IsMongoId, IsNumber, IsOptional, IsPositive } from 'class-validator';

export class CreateProductosProveedoreDto {
@IsMongoId()
proveedorId: string;

@IsMongoId()
productoId: string;

@IsNumber()
@IsPositive()
precioCompra: number;

@IsOptional()
@IsNumber()
tiempoEntregaDias?: number;
}
