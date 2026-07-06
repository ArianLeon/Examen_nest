import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Proveedor } from './entities/proveedore.entity';
import { CreateProveedoreDto } from './dto/create-proveedore.dto';
import { UpdateProveedoreDto } from './dto/update-proveedore.dto';

@Injectable()
export class ProveedoresService {
  constructor(
    @InjectModel(Proveedor.name)
    private readonly proveedorModel: Model<Proveedor>,
  ) {}

  async create(createProveedoreDto: CreateProveedoreDto) {
    try {
      return await this.proveedorModel.create(createProveedoreDto);
    } catch (error) {
      this.handleException(error);
    }
  }

  async findAll() {
    return this.proveedorModel.find().exec();
  }

  async findOne(id: string) {
    let proveedor: Proveedor | null = null;

    if (isValidObjectId(id)) {
      proveedor = await this.proveedorModel.findById(id);
    }

    if (!proveedor) {
      throw new NotFoundException(
        `El proveedor con el id "${id}" no fue encontrado.`,
      );
    }

    return proveedor;
  }

  async update(id: string, updateProveedoreDto: UpdateProveedoreDto) {
    const proveedor = await this.findOne(id);

    try {
      await proveedor.updateOne(updateProveedoreDto);
      return { ...proveedor.toJSON(), ...updateProveedoreDto };
    } catch (error) {
      this.handleException(error);
    }
  }

  async remove(id: string) {
    const proveedor = await this.findOne(id);
    await proveedor.deleteOne();
    return { id };
  }

  private handleException(error: any) {
    if (error.code === 11000) {
      throw new BadRequestException(
        `El proveedor ya existe en la base de datos ${JSON.stringify(error.keyValue)}`,
      );
    }
    console.log(error);
    throw new InternalServerErrorException(
      `No se creó el proveedo`,
    );
  }
}