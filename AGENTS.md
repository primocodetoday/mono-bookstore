# Bookstore

A shop, a basket, and an order. Polish and English. No sign-in.

## Commands

- `docker compose up mongo -d` then `npm run dev` — apps on the host, database in Docker. Shop on port 8000, catalog on 3000. This start does not seed.
- `npm run seed` — sample books only when the catalog is empty.
- `docker compose up --build` — mongo, Nest, and nginx. An empty catalog is filled before the API listens.

## Rule files

- Code: `CODING_STANDARDS.md` for TypeScript, the HTTP client, validation, Nest, tests, or formatting.
- Commits: `ai/commits.md` for a branch, a commit, or a pull request.
- Shop: `ai/frontend.md` for the basket, the order form, prices, or copy.
- Catalog: `ai/backend.md` for books, orders, or the database.
- Libraries: `ai/context7.md` for a library API this repo does not already call.
- Product: `context/foundation` for the product notes.
