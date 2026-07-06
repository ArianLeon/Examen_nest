import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Proveedor extends Document {
@Prop({ required: true })
nombre: string;

@Prop({ required: true, unique: true, index: true })
ruc: string;

@Prop()
telefono: string;

@Prop({ default: true })
activo: boolean;
}

export const ProveedorSchema = SchemaFactory.createForClass(Proveedor);