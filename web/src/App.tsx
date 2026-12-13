import * as React from 'react';
import { Container } from 'react-bootstrap';
import { Loader, TopNav } from '@/components';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { OrderContextProvider } from '@/context/OrderContextProvider';
import '@/theme/siteTheme.scss';
import { ROUTES } from '@/routes';

// Lazy import
const Bookstore = React.lazy(() => import('@/views/Bookstore/Bookstore'));
const Basket = React.lazy(() => import('@/views/Basket/Basket'));
const Order = React.lazy(() => import('@/views/Order/Order'));
const Page404 = React.lazy(() => import('@/views/Page404/Page404'));

const App = () => {
	return (
		<React.Suspense fallback={<Loader />}>
			<OrderContextProvider>
				<BrowserRouter>
					<TopNav />
					<Container as="main">
						<React.Suspense fallback={<Loader />}>
							<Routes>
								<Route path={ROUTES.HOME}
									element={<Navigate to={ROUTES.SHOP_1}
										replace />} />
								<Route path={ROUTES.SHOP}
									element={<Navigate to={ROUTES.SHOP_1}
										replace />} />
								<Route path={ROUTES.SHOP_PARAMS}
									element={<Bookstore />} />
								<Route path={ROUTES.BASKET}
									element={<Basket />} />
								<Route path={ROUTES.ORDER}
									element={<Order />} />
								<Route path="*"
									element={<Page404 />} />
							</Routes>
						</React.Suspense>
					</Container>
				</BrowserRouter>
			</OrderContextProvider>
		</React.Suspense>
	);
};

export default App;
