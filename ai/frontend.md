# Web

- The basket is the reducer in `apps/web/src/basket`. It stays in memory and clears on refresh.
- Submit posts the form fields plus basket lines `{ _id, quantity }`. A field error is an i18n key passed through `t()`.
- Prices render as `20,99 zł`. `formatPrice` writes two decimals, a comma, then ` zł`.
- Page size is 10. The number of page buttons follows the total.
- The shop heading is `t('shared.shop')`. The order heading is the literal `Zamówienie`.
- Copy lives in `public/locales/{pl,en}/translation.json`. The fallback language is Polish.
- `yup.surname_to_short` stays as written. The Polish and English strings say the surname is too long.
- The navy bar is the `--color-navy` token in `src/index.css`.
