import { describe, expect, it } from 'vitest';

import { basketReducer, emptyBasket } from './reducer';

describe('basketReducer', () => {
  it('adds a copy and then removes one', () => {
    const once = basketReducer(emptyBasket, { type: 'add', _id: 'a' });
    const twice = basketReducer(once, { type: 'add', _id: 'a' });
    expect(twice.order).toEqual([{ _id: 'a', quantity: 2 }]);
    const left = basketReducer(twice, { type: 'remove', _id: 'a' });
    expect(left.order).toEqual([{ _id: 'a', quantity: 1 }]);
  });
});
