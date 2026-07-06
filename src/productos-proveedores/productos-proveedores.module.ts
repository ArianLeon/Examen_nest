import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductosProveedoresService } from './productos-proveedores.service';
import { ProductosProveedoresController } from './productos-proveedores.controller';
import {
  ProductoProveedor,
  ProductoProveedorSchema,
} from './entities/productos-proveedore.entity';
import { ProveedoresModule } from '../proveedores/proveedores.module';
import { ProductosModule } from '../productos/productos.module';

@Module({
  controllers: [ProductosProveedoresController],
  providers: [ProductosProveedoresService],
  imports: [
    MongooseModule.forFeature([
      { name: ProductoProveedor.name, schema: ProductoProveedorSchema },
    ]),
    ProveedoresModule,
    ProductosModule,
  ],
})
export class ProductosProveedoresModule {}