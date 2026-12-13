# Commits and pull requests

- Conventional Commits: `feat`, `fix`, `docs`, `chore`, `ci`. Scopes: `web`, `api`, `contracts`, `repo`.
- One pull request into `develop`. Split commits by package when the change crosses packages.
- Use `gh` for GitHub. Do not use a GitHub MCP.
- Push with an explicit refspec: `git push -u origin HEAD:refs/heads/<branch>`.
- Docs-only commits skip the build. Any commit that changes `apps/web`, `apps/api`, or `packages/contracts` needs `npm test` and `npm run build` green first.
- Do not skip hooks.
