import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';

import { basketReducer, emptyBasket, type BasketAction, type BasketState } from './reducer';

type BasketContextValue = {
  state: BasketState;
  dispatch: (action: BasketAction) => void;
};

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(basketReducer, emptyBasket);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket(): BasketContextValue {
  const value = useContext(BasketContext);
  if (!value) {
    throw new Error('Basket is missing');
  }
  return value;
}
