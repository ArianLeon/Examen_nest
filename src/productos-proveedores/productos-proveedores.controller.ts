import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductosProveedoresService } from './productos-proveedores.service';
import { CreateProductosProveedoreDto } from './dto/create-productos-proveedore.dto';

@Controller('product-providers')
export class ProductosProveedoresController {
  constructor(
    private readonly productosProveedoresService: ProductosProveedoresService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createProductosProveedoreDto: CreateProductosProveedoreDto) {
    return this.productosProveedoresService.create(
      createProductosProveedoreDto,
    );
  }

  @Get('provider/:providerId')
  findByProveedor(@Param('providerId') providerId: string) {
    return this.productosProveedoresService.findByProveedor(providerId);
  }
}