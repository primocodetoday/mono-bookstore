import { bookListSchema, bookSchema, type Book, type BookList } from '@bookstore/contracts';

import { api } from '../api';

export async function fetchBooks(page: number): Promise<BookList> {
  const { data } = await api.get('/books', { params: { page } });
  return bookListSchema.parse(data);
}

export async function fetchBook(id: string): Promise<Book> {
  const { data } = await api.get(`/books/${id}`);
  return bookSchema.parse(data);
}
