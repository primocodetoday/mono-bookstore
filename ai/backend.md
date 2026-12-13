---
description: Express and Mongoose API in api/
alwaysApply: false
---

# Backend

Read this before changing routes, models, middleware, or `api/app.js`. Stack: CommonJS, Express 4, Mongoose 7, Joi, joigoose, cookie-session, cors. There is no TypeScript build for the API.

## Where it lives

- Process: `api/app.js`. `require('dotenv').config()`, then Mongo, CORS, JSON, cookie-session, static covers, then the routers.
- Mounts: `/api/v1/books` → `api/routes/books.js`, `/api/v1/orders` → `api/routes/orders.js`. Keep that prefix.
- Models: `api/models/<Name>.model.js`, `module.exports = mongoose.model(...)`.
- Book lookup by id: `api/middleware/getBook.js` sets `res.book` or responds 404/500.
- Covers: `api/public/images/cover`, served at `/static/cover`. `books.js` prefixes a relative `cover_url` with the request host.

## Data

- `Book` is a plain Mongoose schema (`title`, `author`, `cover_url`, `pages`, `price`, `currency`). List pagination in `GET /` loads the match, then slices in process (`page`, 10 per page, optional `title` regex). Do not assume `skip` / `limit` is already there.
- `Order` is a Joi object converted with joigoose (`api/models/Order.model.js`): `order` (array, min 1), `first_name`, `last_name`, `city`, `zip_code` (`/^\d{2}-\d{3}$/` in Joi). `POST /api/v1/orders` assigns `req.body` onto that model and `save()`s. A new order field goes in the Joi object and in `web/src/models/orderSchema.ts` together.
- `User.model.js` and `Role.model.js` exist. `app.js` does not mount auth routes and does not reference those models. Do not add login routes unless the user asks.

## Config

`api/config/db.config.js` exports `HOST: process.env.DB_URL` and `DB: process.env.DB_NAME`. `mongoose.connect` uses `HOST` only. Keys that must be set in `api/.env` (gitignored): `DB_URL`, `DB_NAME`, `PORT`, `FRONT_HOST`, `COOKIE`. `api/.env.example` lists `DATABASE_URL`; nothing reads it.

`FRONT_HOST` is the CORS origin and the `Access-Control-Allow-Origin` header (the web origin, `http://localhost:8000` when `VITE_DEV_PORT` is 8000). Allowed methods in that header are `GET, POST, OPTIONS`.

`docker-compose.yaml` does not run MongoDB. If `DB_URL` does not resolve, point the API process at a local Mongo (`mongodb://127.0.0.1:27017/<DB_NAME>`) without committing the value. Dev server: `npm run dev --workspace=api` from the repo root (`nodemon app.js`).

## Conventions

- Stay on CommonJS (`require` / `module.exports`). Do not convert a file to ESM unless the user asks.
- Validate a new write body with Joi next to the model, the way `Order.model.js` does, before treating `req.body` as trusted.
- Do not print `DB_URL`, `COOKIE`, or any other secret in logs, docs, or commits.
