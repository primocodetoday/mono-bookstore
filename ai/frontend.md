---
description: React, Vite, Bootstrap, and basket state in web/
alwaysApply: false
---

# Frontend

Read this before changing screens, routes, styles, i18n, or the basket. Stack: React 18, TypeScript (`strict`, `strictNullChecks` off), Vite 4, React-Bootstrap, Bootstrap, Sass, Formik, Yup, Axios, i18next. Alias `@/` is `web/src`.

## Where it lives

- Entry: `web/src/index.tsx` mounts `App` and imports `web/src/i18n.ts`.
- Shell: `web/src/App.tsx`. Lazy views, `BrowserRouter`, `Switch`, `Redirect`, `Route` with `component=`. New paths go in the `ROUTES` enum in `web/src/routes/index.ts`, then a `Route` in `App.tsx`.
- Views: `web/src/views/<Name>/<Name>.tsx`, default export, loaded with `React.lazy`.
- Components: `web/src/components/<Name>/<Name>.tsx`, named export, re-exported from `web/src/components/index.ts`.
- Basket: `web/src/context/OrderContextProvider.tsx`, actions in `web/src/context/actions/index.ts`, reducer in `web/src/context/reducers/index.ts`. Read it with `useOrderContext` from `web/src/hooks/useOrderContext.ts`. The thrown error text says `Missing ToastsContext data!`; leave that string unless you are fixing the message.
- HTTP: `web/src/services/BookstoreService.ts`. `baseURL` is `VITE_APP_API`. Methods: `getAll(page)`, `getOne(id)`, `order(state)`.
- Forms: Formik. Yup schema for the order form is `web/src/models/orderSchema.ts`. Field names match the API order body (`first_name`, `last_name`, `city`, `zip_code`, `order`).
- Copy: `useTranslation`. Strings live in `web/public/locales/pl/translation.json` and `web/public/locales/en/translation.json`. `fallbackLng` is `pl`. Add a key to both files.
- Styles: Bootstrap classes plus `web/src/theme/siteTheme.scss`. A view-local sheet stays next to that view (`web/src/views/Bookstore/styles/`).

## Router

`react-router-dom` 6. Routes live in `web/src/App.tsx`: `Routes`, `Route` with `element`, `Navigate` for redirects. Page changes use `useNavigate`. `NavLink` uses `end`, not `exact`. `react-bootstrap` 2 has no `Media`; a cover image sits directly in its column.

## Env

`web/.env` (gitignored): `VITE_APP_API` (currently `http://localhost:3000/api/v1`) and `VITE_DEV_PORT` (currently `8000`). Vite exposes only `VITE_` variables. Dev server: `npm run dev --workspace=web` from the repo root.

## Conventions

- Match the indentation of the file you edit. `.editorconfig` sets LF, a final newline, and `indent_size` 4 where a section applies. The tree mixes tabs and spaces.
- Import app code through `@/`, as existing files do.
- A new visible string goes through `t()`, not a hardcoded Polish or English sentence in JSX.
- Do not add a second client store. Order lines and the receiver form live in `TState` (`web/src/context/reducers/index.ts`).
