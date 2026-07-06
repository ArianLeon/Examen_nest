import { IsBoolean, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateProveedoreDto {
@IsString()
@MinLength(1)
nombre: string;

@IsString()
@MinLength(1)
ruc: string;

@IsOptional()
@IsString()
telefono?: string;

@IsOptional()
@IsBoolean()
activo?: boolean;
}