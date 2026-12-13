import { bookCreateSchema, firstIssueMessage } from '@bookstore/contracts';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';

import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(@Inject(BooksService) private readonly books: BooksService) {}

  @Get()
  list(@Req() req: Request) {
    return this.books.list(req.query, req);
  }

  @Get(':id')
  one(@Param('id') id: string, @Req() req: Request) {
    return this.books.one(id, req);
  }

  @Post()
  create(@Body() body: unknown) {
    const parsed = bookCreateSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({ message: firstIssueMessage(parsed.error) });
    }
    return this.books.create(parsed.data);
  }
}
