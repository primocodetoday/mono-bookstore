import type { OrderBody } from '@bookstore/contracts';
import axios from 'axios';

import { api } from '../api';

export async function postOrder(body: OrderBody): Promise<void> {
  try {
    await api.post('/orders', body);
  } catch (error) {
    if (axios.isAxiosError<{ message?: string }>(error)) {
      throw new Error(error.response?.data?.message ?? 'order');
    }
    throw error;
  }
}
