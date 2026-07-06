import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectModel(Producto.name)
    private readonly productoModel: Model<Producto>,
  ) {}

  async create(createProductoDto: CreateProductoDto) {
    try {
      return await this.productoModel.create(createProductoDto);
    } catch (error) {
      this.handleException(error);
    }
  }

  async findAll() {
    return this.productoModel.find().exec();
  }

  async findOne(id: string) {
    let producto: Producto | null = null;

    if (isValidObjectId(id)) {
      producto = await this.productoModel.findById(id);
    }

    if (!producto) {
      throw new NotFoundException(
        `El producto con el id "${id}" no fue encontrado.`,
      );
    }

    return producto;
  }

  async update(id: string, updateProductoDto: UpdateProductoDto) {
    const producto = await this.findOne(id);

    try {
      await producto.updateOne(updateProductoDto);
      return { ...producto.toJSON(), ...updateProductoDto };
    } catch (error) {
      this.handleException(error);
    }
  }

  async remove(id: string) {
    const producto = await this.findOne(id);
    await producto.deleteOne();
    return { id };
  }

  private handleException(error: any) {
    if (error.code === 11000) {
      throw new BadRequestException(
        `El producto ya existe en la base de datos ${JSON.stringify(error.keyValue)}`,
      );
    }
    console.log(error);
    throw new InternalServerErrorException(
      `No se creó el producto, revise los logs`,
    );
  }
}