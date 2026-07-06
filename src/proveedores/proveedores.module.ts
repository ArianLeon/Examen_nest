import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProveedoresService } from './proveedores.service';
import { ProveedoresController } from './proveedores.controller';
import { Proveedor, ProveedorSchema } from './entities/proveedore.entity';

@Module({
  controllers: [ProveedoresController],
  providers: [ProveedoresService],
  imports: [
    MongooseModule.forFeature([
      { name: Proveedor.name, schema: ProveedorSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class ProveedoresModule {}