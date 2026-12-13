import {
  bookListSchema,
  bookSchema,
  type Book,
  type BookList,
  type OrderBody,
} from '@bookstore/contracts';

export const apiBase = import.meta.env.VITE_APP_API || 'http://localhost:3000/api/v1';

export async function fetchBooks(page: number): Promise<BookList> {
  const response = await fetch(`${apiBase}/books?page=${page}`);
  if (!response.ok) {
    throw new Error('Cannot load books');
  }
  return bookListSchema.parse(await response.json());
}

export async function fetchBook(id: string): Promise<Book> {
  const response = await fetch(`${apiBase}/books/${id}`);
  if (!response.ok) {
    throw new Error('Cannot find book');
  }
  return bookSchema.parse(await response.json());
}

export async function postOrder(body: OrderBody): Promise<void> {
  const response = await fetch(`${apiBase}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const payload = (await response.json()) as { message?: string };
    throw new Error(payload.message ?? 'order');
  }
}
