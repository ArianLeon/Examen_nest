import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class ProductoProveedor extends Document {
@Prop({ type: Types.ObjectId, ref: 'Proveedor', required: true })
proveedorId: Types.ObjectId;

@Prop({ type: Types.ObjectId, ref: 'Producto', required: true })
productoId: Types.ObjectId;

@Prop({ required: true, min: 0.01 })
precioCompra: number;

@Prop()
tiempoEntregaDias: number;
}

export const ProductoProveedorSchema =
SchemaFactory.createForClass(ProductoProveedor);