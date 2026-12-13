import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import pl from '../../public/locales/pl/translation.json';
import { BasketProvider } from '../basket/BasketContext';
import { OrderForm } from './OrderForm';

void i18n.use(initReactI18next).init({
  lng: 'pl',
  resources: { pl: { translation: pl } },
  interpolation: { escapeValue: false },
});

describe('OrderForm', () => {
  it('asks for a name when the fields are empty', async () => {
    const user = userEvent.setup();
    render(
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={new QueryClient()}>
          <MemoryRouter>
            <BasketProvider>
              <OrderForm onPlaced={() => undefined} />
            </BasketProvider>
          </MemoryRouter>
        </QueryClientProvider>
      </I18nextProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'Zamawiam i płacę' }));
    expect(await screen.findByText('Podaj imię')).toBeTruthy();
  });
});
