import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProveedoresModule } from './proveedores/proveedores.module';
import { ProductosModule } from './productos/productos.module';
import { ProductosProveedoresModule } from './productos-proveedores/productos-proveedores.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nest-examn'),
    ProveedoresModule,
    ProductosModule,
    ProductosProveedoresModule,
  ],
})
export class AppModule {}