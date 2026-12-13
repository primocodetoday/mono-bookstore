# Web

Vite SPA in `apps/web`. React 19. React Router as a library: `Routes`, `Route`, `Navigate`, `NavLink`. Not framework mode.

- `src/api.ts` is the Axios instance. `src/services` call it. `src/queries` holds the TanStack Query hooks the pages use. Base URL is `VITE_APP_API`, default `http://localhost:3000/api/v1`.
- The basket is a reducer in React context. It is not persisted.
- The order form is TanStack Form. Validators are the Zod schemas from `@bookstore/contracts`. Field messages are i18n keys passed through `t()`.
- Submit posts the form fields plus basket lines `{ _id, quantity }`.
- Tailwind v4 via `@tailwindcss/vite`. Navy is `--color-navy: #14213d`. Controls use Base UI. Icons are Lucide.
- i18next loads `public/locales/{pl,en}/translation.json`. Fallback is Polish.
- Shop heading uses `t('shared.shop')`. The order heading stays the literal `Zamówienie`.
- Prices: `formatPrice` uses `toFixed(2)` and a comma, then ` zł`.
- Dev server port is 8000.
