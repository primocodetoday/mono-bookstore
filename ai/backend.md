# API

- Env keys stay `DB_URL`, `DB_NAME`, `PORT`, and `FRONT_HOST`. Connect with `DB_URL`. When that URL already names the database, leave `DB_NAME` out of the Mongoose options.
- Routes stay `/api/v1/books` and `/api/v1/orders`. CORS origin is `FRONT_HOST`. Methods are GET, POST, and OPTIONS.
- Covers are served from `public/images/cover` at `/static/cover`.
- List uses `skip` and `limit`. The body is `{ data, metadata: { page, records_per_page: 10, total_records } }`. Optional `title` is a case-insensitive regex.
- GET one book returns the document. A relative `cover_url` is prefixed with the request host. A missing book is `404 { message: 'Cannot find book' }`.
- Create a book with POST `/books`. Leave PATCH and DELETE unmounted.
- POST `/orders` returns `201 { data, message: 'New order added' }`. A failed body returns `400 { message: <i18n key> }`, the first Zod issue.
