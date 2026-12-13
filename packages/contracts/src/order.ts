import { z } from 'zod';

const PAGE_SIZE = 10;

export { PAGE_SIZE };

function limitedText(
  emptyKey: string,
  shortKey: string,
  longKey: string,
  min: number,
  max: number,
) {
  return z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({ code: 'custom', message: emptyKey });
      return;
    }
    if (value.length < min) {
      ctx.addIssue({ code: 'custom', message: shortKey });
    }
    if (value.length > max) {
      ctx.addIssue({ code: 'custom', message: longKey });
    }
  });
}

export const orderLineSchema = z.object({
  _id: z.string().min(1),
  quantity: z.number().int().positive().optional(),
});

export const orderBodySchema = z.object({
  order: z.array(orderLineSchema).min(1),
  first_name: limitedText('yup.enter_name', 'yup.name_to_short', 'yup.name_to_long', 4, 50),
  last_name: limitedText('yup.enter_surname', 'yup.surname_to_short', 'yup.surname_to_long', 5, 50),
  city: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({ code: 'custom', message: 'yup.enter_city' });
    }
  }),
  zip_code: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({ code: 'custom', message: 'yup.enter_zip_code' });
      return;
    }
    if (!/^\d{2}-\d{3}$/.test(value)) {
      ctx.addIssue({ code: 'custom', message: 'yup.invalid_zip_code' });
    }
  }),
});

export type OrderBody = z.infer<typeof orderBodySchema>;

export function firstIssueMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? 'invalid';
}
