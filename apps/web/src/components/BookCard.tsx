import { Button } from '@base-ui/react/button';
import type { Book } from '@bookstore/contracts';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useBasket } from '../basket/BasketContext';
import { Snack } from './Snack';

export function BookCard({ book }: { book: Book }) {
  const { t } = useTranslation();
  const { dispatch } = useBasket();
  const [added, setAdded] = useState(false);

  return (
    <article className="flex h-full flex-col rounded border border-stone-200 bg-white p-3">
      <div className="grid gap-3 sm:grid-cols-[5fr_7fr]">
        <img className="w-full rounded border" src={book.cover_url} alt={book.title} />
        <div>
          <p className="mb-2 text-sm font-semibold uppercase">{book.title}</p>
          <p>
            {t('item.authors')}: <strong>{book.author}</strong>
          </p>
          <p>
            {t('item.page_number')}: <strong>{book.pages}</strong>
          </p>
        </div>
      </div>
      <Button
        className="mt-auto ml-auto rounded border border-navy px-3 py-2 text-sm font-bold uppercase text-navy"
        onClick={() => {
          dispatch({ type: 'add', _id: book._id });
          setAdded(true);
        }}
      >
        {t('item.add_to_basket')}
      </Button>
      <Snack open={added} onClose={() => setAdded(false)}>
        {t('item.item_has_been_added')}
      </Snack>
    </article>
  );
}
