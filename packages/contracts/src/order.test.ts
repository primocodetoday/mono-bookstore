import { describe, expect, it } from 'vitest';

import { orderBodySchema } from './order';

const line = { _id: 'abc', quantity: 1 };

describe('orderBodySchema', () => {
  it('accepts a complete order', () => {
    const parsed = orderBodySchema.safeParse({
      order: [line],
      first_name: 'Anna',
      last_name: 'Kowalska',
      city: 'Kraków',
      zip_code: '30-001',
    });
    expect(parsed.success).toBe(true);
  });

  it('names an empty first name', () => {
    const parsed = orderBodySchema.safeParse({
      order: [line],
      first_name: '',
      last_name: 'Kowalska',
      city: 'Kraków',
      zip_code: '30-001',
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues[0]?.message).toBe('yup.enter_name');
    }
  });

  it('names a short first name', () => {
    const parsed = orderBodySchema.safeParse({
      order: [line],
      first_name: 'An',
      last_name: 'Kowalska',
      city: 'Kraków',
      zip_code: '30-001',
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues.some((issue) => issue.message === 'yup.name_to_short')).toBe(true);
    }
  });

  it('rejects a code that is not dd-ddd', () => {
    const parsed = orderBodySchema.safeParse({
      order: [line],
      first_name: 'Anna',
      last_name: 'Kowalska',
      city: 'Kraków',
      zip_code: '30001',
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues.some((issue) => issue.message === 'yup.invalid_zip_code')).toBe(
        true,
      );
    }
  });

  it('rejects an empty basket', () => {
    const parsed = orderBodySchema.safeParse({
      order: [],
      first_name: 'Anna',
      last_name: 'Kowalska',
      city: 'Kraków',
      zip_code: '30-001',
    });
    expect(parsed.success).toBe(false);
  });
});
