import { pageCount } from '@bookstore/contracts';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { fetchBooks } from '../api';
import { BookCard } from '../components/BookCard';

export function Bookstore() {
  const { t } = useTranslation();
  const params = useParams();
  const page = Number(params.page) || 1;
  const navigate = useNavigate();
  const books = useQuery({
    queryKey: ['books', page],
    queryFn: () => fetchBooks(page),
  });
  const total = books.data?.metadata.total_records ?? 0;
  const pages = pageCount(total);

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{t('shared.shop')}</h1>
        <div className="flex gap-2">
          {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              className={number === page ? 'font-bold underline' : ''}
              onClick={() => navigate(`/shop/${number}`)}
            >
              {number}
            </button>
          ))}
        </div>
      </div>
      {books.isLoading ? (
        <p>{t('shared.loading')}</p>
      ) : (
        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {books.data?.data.map((book) => (
            <li key={book._id}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
