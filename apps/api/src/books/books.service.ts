import {
  bookCreateSchema,
  listQuerySchema,
  PAGE_SIZE,
  type BookCreate,
} from '@bookstore/contracts';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import type { Request } from 'express';

import { Book } from './book.schema';

@Injectable()
export class BooksService {
  constructor(@InjectModel(Book.name) private readonly books: Model<Book>) {}

  async list(raw: { page?: unknown; title?: unknown }, req: Request) {
    const title = Array.isArray(raw.title) ? raw.title[0] : raw.title;
    const query = listQuerySchema.parse({
      page: raw.page,
      title: typeof title === 'string' ? title : undefined,
    });
    const filter = query.title ? { title: new RegExp(query.title, 'i') } : {};
    const total = await this.books.countDocuments(filter);
    const docs = await this.books
      .find(filter)
      .skip((query.page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE);
    return {
      data: docs.map((doc) => this.withCover(doc.toObject(), req)),
      metadata: {
        page: query.page,
        records_per_page: PAGE_SIZE,
        total_records: total,
      },
    };
  }

  async one(id: string, req: Request) {
    try {
      const doc = await this.books.findById(id);
      if (!doc) {
        throw new HttpException({ message: 'Cannot find book' }, HttpStatus.NOT_FOUND);
      }
      return this.withCover(doc.toObject(), req);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      const message = error instanceof Error ? error.message : 'Cannot find book';
      throw new HttpException({ message }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async create(body: BookCreate) {
    const parsed = bookCreateSchema.parse(body);
    const doc = await this.books.create(parsed);
    return doc.toObject();
  }

  private withCover(book: { cover_url: string; _id: unknown }, req: Request) {
    const cover = book.cover_url.startsWith('http')
      ? book.cover_url
      : `${req.protocol}://${req.get('host')}${book.cover_url}`;
    return { ...book, _id: String(book._id), cover_url: cover };
  }
}
