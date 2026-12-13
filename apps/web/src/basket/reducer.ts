export type Line = {
  _id: string;
  quantity: number;
};

export type BasketState = {
  order: Line[];
};

export const emptyBasket: BasketState = { order: [] };

export type BasketAction =
  | { type: 'add'; _id: string }
  | { type: 'remove'; _id: string }
  | { type: 'reset' };

export function basketReducer(state: BasketState, action: BasketAction): BasketState {
  if (action.type === 'reset') {
    return emptyBasket;
  }
  if (action.type === 'add') {
    const existing = state.order.find((line) => line._id === action._id);
    if (!existing) {
      return { order: [...state.order, { _id: action._id, quantity: 1 }] };
    }
    return {
      order: state.order.map((line) =>
        line._id === action._id ? { ...line, quantity: line.quantity + 1 } : line,
      ),
    };
  }
  return {
    order: state.order.flatMap((line) => {
      if (line._id !== action._id) {
        return [line];
      }
      if (line.quantity > 1) {
        return [{ ...line, quantity: line.quantity - 1 }];
      }
      return [];
    }),
  };
}
