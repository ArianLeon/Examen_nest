import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Producto extends Document {
@Prop({ required: true })
nombre: string;

@Prop({ required: true, unique: true, index: true })
sku: string;

@Prop()
categoria: string;
}

export const ProductoSchema = SchemaFactory.createForClass(Producto);