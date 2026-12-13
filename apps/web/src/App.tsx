import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { BasketProvider } from './basket/BasketContext';
import { TopNav } from './components/TopNav';
import { Basket } from './pages/Basket';
import { Bookstore } from './pages/Bookstore';
import { Order } from './pages/Order';
import { Page404 } from './pages/Page404';

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BasketProvider>
        <BrowserRouter>
          <TopNav />
          <Routes>
            <Route path="/" element={<Navigate to="/shop/1" replace />} />
            <Route path="/shop" element={<Navigate to="/shop/1" replace />} />
            <Route path="/shop/:page" element={<Bookstore />} />
            <Route path="/basket" element={<Basket />} />
            <Route path="/order" element={<Order />} />
            <Route path="*" element={<Page404 />} />
          </Routes>
        </BrowserRouter>
      </BasketProvider>
    </QueryClientProvider>
  );
}
