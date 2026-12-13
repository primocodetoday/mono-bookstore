import type { OrderBody } from '@bookstore/contracts';
import { useMutation } from '@tanstack/react-query';

import { postOrder } from '../services/orders';

export function usePlaceOrder() {
  return useMutation({
    mutationFn: (body: OrderBody) => postOrder(body),
  });
}
