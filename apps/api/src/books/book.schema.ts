import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookDocument = HydratedDocument<Book>;

@Schema({ collection: 'books' })
export class Book {
  @Prop({ type: String, required: true })
  title!: string;

  @Prop({ type: String, required: true })
  author!: string;

  @Prop({ type: String, required: true })
  cover_url!: string;

  @Prop({ type: Number, required: true })
  pages!: number;

  @Prop({ type: Number, required: true })
  price!: number;

  @Prop({ type: String, required: true })
  currency!: string;
}

export const BookSchema = SchemaFactory.createForClass(Book);
