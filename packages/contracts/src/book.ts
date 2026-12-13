import { z } from 'zod';

import { PAGE_SIZE } from './order';

export const bookSchema = z.object({
  _id: z.string(),
  title: z.string(),
  author: z.string(),
  cover_url: z.string(),
  pages: z.number(),
  price: z.number(),
  currency: z.string(),
});

export type Book = z.infer<typeof bookSchema>;

export const bookListSchema = z.object({
  data: z.array(bookSchema),
  metadata: z.object({
    page: z.number(),
    records_per_page: z.number(),
    total_records: z.number(),
  }),
});

export type BookList = z.infer<typeof bookListSchema>;

export const bookCreateSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  cover_url: z.string().min(1),
  pages: z.number().int().positive(),
  price: z.number().nonnegative(),
  currency: z.string().min(1),
});

export type BookCreate = z.infer<typeof bookCreateSchema>;

export const listQuerySchema = z.object({
  page: z.coerce.number().int().positive().catch(1),
  title: z.string().optional(),
});

export function pageCount(total: number): number {
  if (total <= 0) {
    return 1;
  }
  return Math.ceil(total / PAGE_SIZE);
}
