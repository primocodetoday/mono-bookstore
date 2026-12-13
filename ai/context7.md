---
description: Use Context7 MCP for library documentation
alwaysApply: true
---

# Documentation — Context7

When working with libraries, frameworks, SDKs, or external APIs, fetch current documentation via Context7 MCP. Do not rely on training knowledge.

Server: `user-context7`. Tools: `resolve-library-id`, then `query-docs`.

## When to use

- package setup and configuration
- code generation that calls a library API
- API reference, version migrations, breaking changes
- this app's stack: React 18, Vite 4, TypeScript, React Router, React-Bootstrap, Bootstrap, Formik, Yup, Axios, i18next, Express, Mongoose, Joi, and any other dependency in `package.json`, `web/package.json`, or `api/package.json`

## When not to use

- reviewing this repository's own code
- general programming concepts unrelated to a specific library
- project rules — see [commits.md](commits.md), [frontend.md](frontend.md), [backend.md](backend.md)

## Steps

1. **`resolve-library-id`** — `libraryName` is the official name (`React`, not `react`). `query` is the user's full question.
2. **Pick an ID** — closest name, higher benchmark score, official source over a fork. Prefer a version-specific ID when the manifest pins one.
3. **`query-docs`** — `libraryId` from step 2, `query` scoped to one concept. Pass the version from the workspace `package.json` when the project pins one.
4. **Answer** from the fetched docs. Include the code example and the version Context7 actually served.

Limit: **max 3 `resolve-library-id` calls and max 3 `query-docs` calls per user question**.

## Rules

- Pass the **full question** as `query`. One topic per `query-docs` call.
- Do not put secrets, credentials, or connection strings in the query.
- Context7 does not replace this repo's rules. `web/src/App.tsx` still uses React Router v5 names (`Switch`, `Redirect`, `component`) while `web/package.json` lists `react-router-dom` 6 — follow [frontend.md](frontend.md), not a generic v6 snippet.
