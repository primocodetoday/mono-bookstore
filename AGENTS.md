# Repository Guidelines

## Hard rules

- Feature branches start from `origin/develop` with `--no-track`. Never commit or push `develop`.
- Conventional Commits. Scopes are `web`, `api`, `contracts`, or `repo`. No tool attribution in messages.
- Do not commit `.env` files or connection strings. New text files are UTF-8 without a BOM.
- The shop, basket, and order stay. No sign-in. Page size is 10. Amounts are `20,99 zł`.
- Preserve the Polish string `yup.surname_to_short` even though it says the surname is too long.
- Context7 before library APIs. See `ai/context7.md`.

## Commands

- `docker compose up mongo -d` then `npm run dev` — host apps, database in Docker. Port 8000 and 3000.
- `npm run seed` — sample books only when the catalog is empty. `npm run dev` does not seed.
- `docker compose up --build` — mongo, Nest, and nginx. That start fills an empty catalog.
- `npm test`, `npm run lint`, `npm run fmt:check`, `npm run build`.

## Layout

- `apps/web` — Vite, React 19, React Router, TanStack Query, TanStack Form, Tailwind, Base UI, i18next.
- `apps/api` — NestJS and Mongoose. Routes stay `/api/v1/books` and `/api/v1/orders`.
- `packages/contracts` — Zod schemas shared by both apps.
- `context/foundation` — product notes. Stack choices live in the shape notes Forward blocks.
- `ai/` — commits, frontend, backend, Context7.

## Product rules that are easy to break

- List body is `{ data, metadata: { page, records_per_page: 10, total_records } }`.
- A created order is `201` with `{ data, message: 'New order added' }`. A bad field is `400` with `{ message: <i18n key> }`.
- A missing book is `{ message: 'Cannot find book' }`.
- The basket lives in memory and is cleared on refresh.
- Env keys stay `DB_URL`, `DB_NAME`, `PORT`, `FRONT_HOST`, `VITE_APP_API`.
