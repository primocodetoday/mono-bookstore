import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

@Schema({ _id: false })
export class OrderLine {
  @Prop({ type: String, required: true })
  _id!: string;

  @Prop({ type: Number })
  quantity?: number;
}

export const OrderLineSchema = SchemaFactory.createForClass(OrderLine);

@Schema({ collection: 'orders' })
export class Order {
  @Prop({ type: [OrderLineSchema], required: true })
  order!: OrderLine[];

  @Prop({ type: String, required: true })
  first_name!: string;

  @Prop({ type: String, required: true })
  last_name!: string;

  @Prop({ type: String, required: true })
  city!: string;

  @Prop({ type: String, required: true })
  zip_code!: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
