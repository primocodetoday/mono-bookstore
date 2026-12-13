# Coding standards

TypeScript `strict` stays on in `apps/api`, `apps/web`, and `packages/contracts`.

`apps/web` is an ES module. `apps/api` and `packages/contracts` stay CommonJS. The catalog keeps `experimentalDecorators` and `emitDecoratorMetadata`.

Book and order rules are the Zod schemas in `packages/contracts`. The catalog parses a request with `safeParse` and returns `firstIssueMessage`. The order form uses those same schemas.

Shop HTTP goes through the Axios instance in `apps/web/src/api.ts`. `apps/web/src/services` call that instance. Pages use the hooks in `apps/web/src/queries`.

Route the shop with the React Router library: `Routes`, `Route`, `Navigate`, `NavLink`.

The catalog talks to Mongo through `@nestjs/mongoose` models.

Catalog tests boot `mongodb-memory-server` and the Nest app. Shop tests render with Testing Library.

Lint with oxlint and format with oxfmt. Settings stay in `.oxlintrc.json` and `.oxfmtrc.json`.
