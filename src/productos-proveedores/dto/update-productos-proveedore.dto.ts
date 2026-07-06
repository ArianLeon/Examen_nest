import { PartialType } from '@nestjs/mapped-types';
import { CreateProductosProveedoreDto } from './create-productos-proveedore.dto';

export class UpdateProductosProveedoreDto extends PartialType(CreateProductosProveedoreDto) {}
