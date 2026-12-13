import { useQueries, useQuery } from '@tanstack/react-query';

import type { Line } from '../basket/reducer';
import { fetchBook, fetchBooks } from '../services/books';

export function useBooks(page: number) {
  return useQuery({
    queryKey: ['books', page],
    queryFn: () => fetchBooks(page),
  });
}

export function useBasketBooks(lines: Line[]) {
  return useQueries({
    queries: lines.map((line) => ({
      queryKey: ['book', line._id],
      queryFn: () => fetchBook(line._id),
    })),
  });
}
