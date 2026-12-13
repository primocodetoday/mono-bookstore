# Bookstore

A shop, a basket, and an order form. Polish and English. Amounts use a comma and two decimal places.

## Run locally

Start Mongo, then the apps on the host:

```bash
docker compose up mongo -d
npm install
npm run dev
```

The shop is at http://localhost:8000 and the catalog at http://localhost:3000/api/v1. Copy `apps/api/.env.example` to `apps/api/.env` if you want the API to read a file. The example already points at `mongodb://127.0.0.1:27017/myFirstDatabase`.

`npm run dev` does not add sample books. `npm run seed` inserts them only when the catalog is empty.

## Full containers

```bash
docker compose up --build
```

Mongo, the catalog (Node 22), and nginx for the built pages. An empty catalog is filled before the catalog listens. The browser still calls http://localhost:3000/api/v1. Images are not pushed.

## Checks

```bash
npm run lint
npm run fmt:check
npm run typecheck
npm test --workspace=@bookstore/web
npm test --workspace=@bookstore/api
npm test --workspace=@bookstore/contracts
npm run build
```
