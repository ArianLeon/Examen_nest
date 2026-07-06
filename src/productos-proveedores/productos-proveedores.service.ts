import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { ProductoProveedor } from './entities/productos-proveedore.entity';
import { CreateProductosProveedoreDto } from './dto/create-productos-proveedore.dto';
import { Proveedor } from '../proveedores/entities/proveedore.entity';
import { Producto } from '../productos/entities/producto.entity';

@Injectable()
export class ProductosProveedoresService {
  constructor(
    @InjectModel(ProductoProveedor.name)
    private readonly productoProveedorModel: Model<ProductoProveedor>,
    @InjectModel(Proveedor.name)
    private readonly proveedorModel: Model<Proveedor>,
    @InjectModel(Producto.name)
    private readonly productoModel: Model<Producto>,
  ) {}

  async create(createProductosProveedoreDto: CreateProductosProveedoreDto) {
    const { proveedorId, productoId } = createProductosProveedoreDto;

    if (
      !isValidObjectId(proveedorId) ||
      !(await this.proveedorModel.findById(proveedorId))
    ) {
      throw new NotFoundException(
        `El proveedor con el id "${proveedorId}" no fue encontrado.`,
      );
    }


    if (
      !isValidObjectId(productoId) ||
      !(await this.productoModel.findById(productoId))
    ) {
      throw new NotFoundException(
        `El producto con el id "${productoId}" no fue encontrado.`,
      );
    }

    return this.productoProveedorModel.create(createProductosProveedoreDto);
  }

  async findByProveedor(proveedorId: string) {
    if (!isValidObjectId(proveedorId)) {
      throw new NotFoundException(
        `El proveedor con el id "${proveedorId}" no fue encontrado.`,
      );
    }

    const proveedor = await this.proveedorModel.findById(proveedorId);
    if (!proveedor) {
      throw new NotFoundException(
        `El proveedor con el id "${proveedorId}" no fue encontrado.`,
      );
    }

    return this.productoProveedorModel
      .find({ proveedorId })
      .populate('productoId')
      .populate('proveedorId');
  }
}