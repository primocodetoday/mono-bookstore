import { Button } from '@base-ui/react/button';
import { BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

import { useBasket } from '../basket/BasketContext';

export function TopNav() {
  const { t, i18n } = useTranslation();
  const { state } = useBasket();
  const next = i18n.language.startsWith('en') ? 'pl' : 'en';

  return (
    <header className="sticky top-0 z-10 mb-8 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <NavLink to="/shop/1" className="flex items-center gap-2 font-bold uppercase">
          <BookOpen size={20} />
          {t('shared.bookstore')}
        </NavLink>
        <nav className="ml-auto flex items-center gap-4 text-sm font-bold uppercase">
          <NavLink to="/shop/1" end>
            {t('shared.shop')}
          </NavLink>
          <NavLink to="/basket" className="flex items-center gap-2">
            {t('shared.basket')}
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs">
              {state.order.length}
            </span>
          </NavLink>
          <Button className="font-bold uppercase" onClick={() => void i18n.changeLanguage(next)}>
            {next}
          </Button>
        </nav>
      </div>
    </header>
  );
}
