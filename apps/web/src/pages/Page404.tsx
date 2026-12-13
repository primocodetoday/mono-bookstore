import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function Page404() {
  const { t } = useTranslation();
  return (
    <div className="px-4 text-center">
      <h1 className="text-2xl font-semibold">404</h1>
      <p>{t('shared.404_info')}</p>
      <Link to="/shop/1">{t('shared.shop')}</Link>
    </div>
  );
}
