import { Button } from '@base-ui/react/button';
import { Input } from '@base-ui/react/input';
import { orderBodySchema } from '@bookstore/contracts';
import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { useBasket } from '../basket/BasketContext';
import { usePlaceOrder } from '../queries/orders';
import { Snack } from './Snack';

const receiverSchema = orderBodySchema.pick({
  first_name: true,
  last_name: true,
  city: true,
  zip_code: true,
});

function issueText(error: unknown): string {
  if (typeof error === 'string') {
    return error;
  }
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string') {
      return message;
    }
  }
  return '';
}

const fields = [
  ['first_name', 'order.first_name'],
  ['last_name', 'order.last_name'],
  ['city', 'order.city'],
  ['zip_code', 'order.zip_code'],
] as const;

export function OrderForm({ onPlaced }: { onPlaced: () => void }) {
  const { t } = useTranslation();
  const { state, dispatch } = useBasket();
  const placeOrder = usePlaceOrder();
  const [sent, setSent] = useState(false);
  const [refused, setRefused] = useState(false);

  const form = useForm({
    defaultValues: {
      first_name: '',
      last_name: '',
      city: '',
      zip_code: '',
    },
    validators: {
      onChange: receiverSchema,
      onSubmit: receiverSchema,
    },
    onSubmit: async ({ value }) => {
      const parsed = orderBodySchema.safeParse({ ...value, order: state.order });
      if (!parsed.success) {
        setRefused(true);
        return;
      }
      try {
        await placeOrder.mutateAsync(parsed.data);
        onPlaced();
        setSent(true);
        dispatch({ type: 'reset' });
      } catch (error) {
        setRefused(true);
        const message = error instanceof Error ? error.message : '';
        if (message.startsWith('yup.')) {
          form.setFieldMeta(message.includes('zip') ? 'zip_code' : 'first_name', (meta) => ({
            ...meta,
            errorMap: { onSubmit: message },
          }));
        }
      }
    },
  });

  return (
    <section>
      <form
        className="mx-auto flex max-w-md flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          void form.handleSubmit();
        }}
      >
        {fields.map(([name, label]) => (
          <form.Field key={name} name={name}>
            {(field) => (
              <label className="flex flex-col gap-1 text-sm">
                {t(label)}
                <Input
                  className="rounded border border-stone-300 px-3 py-2"
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                />
                {[...new Set(field.state.meta.errors.map(issueText).filter(Boolean))].map(
                  (text) => (
                    <span key={text} className="text-red-700">
                      {t(text)}
                    </span>
                  ),
                )}
              </label>
            )}
          </form.Field>
        ))}
        <Button
          className="rounded border border-navy px-3 py-2 font-bold uppercase text-navy"
          type="submit"
        >
          {t('order.order_and_pay')}
        </Button>
        <Link to="/basket">{t('order.back')}</Link>
      </form>
      <Snack open={sent} onClose={() => setSent(false)}>
        {t('snack.order_has_been_sent')}
      </Snack>
      <Snack open={refused} onClose={() => setRefused(false)}>
        {t('snack.correct_order')}
      </Snack>
    </section>
  );
}
