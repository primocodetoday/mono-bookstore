import { firstIssueMessage, orderBodySchema } from '@bookstore/contracts';
import { BadRequestException, Body, Controller, HttpCode, Inject, Post } from '@nestjs/common';

import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(OrdersService) private readonly orders: OrdersService) {}

  @Post()
  @HttpCode(201)
  create(@Body() body: unknown) {
    const parsed = orderBodySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({ message: firstIssueMessage(parsed.error) });
    }
    return this.orders.create(parsed.data);
  }
}
