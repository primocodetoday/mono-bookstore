import { describe, expect, it } from 'vitest';

import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('prints a comma and two decimal places', () => {
    expect(formatPrice(20.99)).toBe('20,99 zł');
    expect(formatPrice(20.99 + 24.99 + 23.99)).toBe('69,97 zł');
  });
});
