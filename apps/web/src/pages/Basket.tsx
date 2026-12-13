import { useQueries } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { fetchBook } from '../api';
import { useBasket } from '../basket/BasketContext';
import { formatPrice } from '../formatPrice';

export function Basket() {
  const { t } = useTranslation();
  const { state, dispatch } = useBasket();
  const queries = useQueries({
    queries: state.order.map((line) => ({
      queryKey: ['book', line._id],
      queryFn: () => fetchBook(line._id),
    })),
  });
  const rows = state.order.map((line, index) => ({
    line,
    book: queries[index]?.data,
  }));
  const total = rows.reduce((sum, row) => sum + (row.book?.price ?? 0) * row.line.quantity, 0);

  return (
    <div className="mx-auto max-w-3xl px-4">
      <h1 className="mb-4 text-2xl font-semibold">{t('shared.basket')}</h1>
      {state.order.length === 0 ? (
        <p className="text-center font-bold uppercase">
          {t('basket.no_items_1')} <Link to="/shop/1">{t('basket.no_item_2')}</Link>
        </p>
      ) : (
        <section>
          <ul className="divide-y border-y">
            {rows.map(({ line, book }) => (
              <li key={line._id} className="flex items-center gap-4 py-3">
                <span className="flex-1">{book?.title}</span>
                <span>
                  {line.quantity} {t('basket.pcs')}
                </span>
                <span>{book ? formatPrice(book.price * line.quantity) : ''}</span>
                <button
                  type="button"
                  aria-label="remove"
                  onClick={() => dispatch({ type: 'remove', _id: line._id })}
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-right">
            {t('basket.value')} <strong>{formatPrice(total)}</strong>
          </p>
          <div className="mt-3 text-right">
            <Link
              className="rounded border border-navy px-3 py-2 font-bold uppercase text-navy"
              to="/order"
            >
              {t('basket.order')}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
