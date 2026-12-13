import type { OrderBody } from '@bookstore/contracts';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Order } from './order.schema';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private readonly orders: Model<Order>) {}

  async create(body: OrderBody) {
    const doc = await this.orders.create(body);
    return { data: doc.toObject(), message: 'New order added' };
  }
}
