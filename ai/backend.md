# API

NestJS in `apps/api`, CommonJS, strict TypeScript. Mongoose through `@nestjs/mongoose`. Do not use the raw Mongo driver.

- `DB_URL` is the connection string. `DB_NAME` is kept for compatibility and is not passed separately when the URL already includes the database.
- Global prefix `api/v1`. CORS origin is `FRONT_HOST`. Methods GET, POST, OPTIONS.
- Covers are served from `public/images/cover` at `/static/cover`.
- List uses `skip` and `limit`. Page size is 10. Optional `title` is a case-insensitive regex.
- GET one book returns the document. A relative `cover_url` is prefixed with the request host.
- POST `/books` creates a book. PATCH and DELETE are not mounted.
- POST `/orders` validates with `orderBodySchema`. Success `201 { data, message: 'New order added' }`. Failure `400 { message: <first Zod issue> }`.
- `src/seed.ts` inserts sample books only when the collection is empty. `docker compose` runs it before listen. `turbo dev` does not.
- Tests use mongodb-memory-server.
