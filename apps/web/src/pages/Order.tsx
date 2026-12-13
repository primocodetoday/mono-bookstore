import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { useBasket } from '../basket/BasketContext';
import { OrderForm } from '../components/OrderForm';

export function Order() {
  const { t } = useTranslation();
  const { state } = useBasket();
  const [placed, setPlaced] = useState(false);
  const empty = state.order.length === 0 && !placed;

  return (
    <div className="mx-auto max-w-3xl px-4">
      <h1 className="mb-4 text-2xl font-semibold">Zamówienie</h1>
      {empty ? (
        <p>
          {t('order.no_items_info')} <Link to="/shop/1">{t('order.to_bookstore')}</Link>
        </p>
      ) : placed ? (
        <p>{t('order.your_order_has_been_sent')}</p>
      ) : (
        <OrderForm onPlaced={() => setPlaced(true)} />
      )}
    </div>
  );
}
