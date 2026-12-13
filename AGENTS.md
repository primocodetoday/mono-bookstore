# Repository Guidelines

`AGENTS.md` is the entry. English. Files in `ai/` are English. A Polish phrase stays only as a trigger the user says, or as a string the repo already stores (`fallbackLng: 'pl'`, copy in `web/public/locales/`).

mono-bookstore is an npm-workspaces app: a React 18 + Vite SPA in `web/` and an Express + Mongoose API in `api/`. Lerna is the workspace runner. Human overview: `@README.md`.

## Hard rules

- Do not `git commit` or `git push` unless the user asks. Propose the message and wait. See [ai/commits.md](ai/commits.md).
- Never commit or push on `develop` or `main`. Feature branch off `origin/develop` with `--no-track`. Pull requests target `develop`.
- GitHub is the `gh` CLI, not GitHub MCP.
- Library, framework, or API usage: Context7 before writing code. See [ai/context7.md](ai/context7.md).
- Do not commit `api/.env` or `web/.env`. The API reads `DB_URL` and `DB_NAME` in `api/config/db.config.js`. `DATABASE_URL` in `api/.env.example` is unused.
- Basket state stays in `OrderContext` (`useReducer` in `web/src/context/`). Do not add Redux or Zustand.
- This repo has no test runner and no GitHub Actions workflow. Do not add either unless the user asks.
- Write new files as UTF-8 without a BOM. `api/.env` and `web/.env` already start with one; do not add one to Docker, nginx, or shell files.

## Commands

From the repo root, after `npm install`:

- `npm run dev --workspace=web` — Vite.
- `npm run dev --workspace=api` — nodemon. Requires a reachable `DB_URL`.
- `npx lerna run dev` — both workspaces, as in `@README.md`.
- `npm run build --workspace=web` — production SPA build. The API has no build or test script.

`FRONT_HOST` must equal the web origin. `VITE_APP_API` must equal `http://localhost:<PORT>/api/v1`.

## Guidelines

- [ai/commits.md](ai/commits.md) — Conventional Commits, branch policy, pull requests (`alwaysApply`).
- [ai/context7.md](ai/context7.md) — current library docs via Context7 (`alwaysApply`).
- [ai/frontend.md](ai/frontend.md) — React, Vite, Bootstrap, Formik, i18next in `web/`. Read before changing screens, routes, styles, or the basket.
- [ai/backend.md](ai/backend.md) — Express and Mongoose in `api/`. Read before changing routes, models, or `app.js`.

## Layout

- `web/` — Vite SPA. Dev port is `VITE_DEV_PORT` in `web/.env`. Alias `@/` is `web/src` (`web/vite.config.ts`, `web/tsconfig.json`).
- `api/` — CommonJS Express. Listen port is `PORT` (default 3000). Mounted routes: `/api/v1/books`, `/api/v1/orders`.
- Root `package.json` — workspaces `api` and `web`, plus Lerna.
- `docker-compose.yaml` runs the published images `primoza/react/bookstore` and `primoza/bookstore-api`. It does not start MongoDB.
