# Commits and pull requests

- Start a feature branch from `origin/develop` with `--no-track`. Commit and push that branch. Leave `develop` uncommitted and unpushed.
- Write Conventional Commits with type `feat`, `fix`, `docs`, `chore`, or `ci`, and scope `web`, `api`, `contracts`, or `repo`. The message names the change. Leave tool names out of it.
- Open one pull request into `develop`. When a change crosses packages, split the commits by package.
- Use `gh` for GitHub. Leave GitHub MCP tools unused.
- Push with an explicit refspec: `git push -u origin HEAD:refs/heads/<branch>`.
- Keep `.env` files and connection strings untracked. Write new text files as UTF-8 without a BOM.
- A docs-only commit skips the build. A commit that changes `apps/web`, `apps/api`, or `packages/contracts` needs `npm test` and `npm run build` green first.
