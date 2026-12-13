---
description: Conventional Commits, branch policy, and pull requests into develop
alwaysApply: true
---

# Commits

There is no roadmap file and no `task` runner. Non-roadmap branches omit a roadmap id. There is no CI workflow; the only local gate for web code is `npm run build --workspace=web`.

## Format

Conventional Commits: `<type>(<scope>): <short description>`

```
feat(web): add locale switcher to the basket
```

Optional body when the subject is not enough. Recent history also has Dependabot subjects `build(deps):` and older prefixes `web:` / `api:` / `dev:`. New commits use the Conventional Commits form above.

## Types

| Type | Usage |
|------|-------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Refactoring without behavior change |
| `test` | Tests |
| `docs` | Documentation |
| `style` | Formatting, whitespace, no logic changes |
| `chore` | Tooling, deps, config |
| `perf` | Performance improvement |
| `build` | Dependency bumps (Dependabot uses `build(deps):`) |

## Scope

Workspace or area: `web`, `api`, `repo`.

## Branch naming

Branch **prefix** is not the Conventional Commits `type`. Use a full word (`feature`, not `feat`).

**Format:** `<prefix>/<change-id>`

| Part | Rule | Examples |
|------|------|----------|
| `prefix` | `feature`, `fix`, `chore`, `docs`, `refactor`, `test` | `feature`, `chore` |
| `change-id` | Kebab-case | `agents-onboarding` |

```
feature/agents-onboarding
chore/repo-workflow-rules
```

## Branch policy — never commit on `develop`

Never land work directly on `develop`. Changes reach `develop` only through a merged pull request. The same ban applies to `main` and `master`.

| Forbidden | Required instead |
|-----------|------------------|
| `git commit` on `develop` | Feature branch off latest `origin/develop` |
| `git push origin develop` | `git push -u origin HEAD:refs/heads/<feature-branch>` + PR |
| A merge that adds commits on local `develop` | Rebase or merge `develop` into the feature branch, then PR |

Before every commit or push, run `git branch --show-current` and `git branch -vv`. If the current branch is `develop`, `main`, or `master`, stop and create a branch first.

### Create a feature branch

```bash
git fetch origin develop
git checkout -b <prefix>/<change-id> origin/develop --no-track
```

Do not use `git checkout -b <branch> origin/develop` without `--no-track`. That sets upstream to `origin/develop`, so a bare `git push` updates remote `develop`.

Immediately after creating the branch, and before every commit or push:

```bash
git branch -vv   # must NOT show [origin/develop] or [origin/main]
```

If upstream is wrong and the remote feature branch does not exist yet: `git branch --unset-upstream`. After the first push use `git push -u origin HEAD:refs/heads/<branch>`.

PR target is `develop`. Remote: `https://github.com/primocodetoday/mono-bookstore.git`.

## Git — when to commit

- The agent does not commit unless the user explicitly asks.
- The agent does not push unless the user explicitly asks.
- The agent never commits on `develop`.
- When the user asks for a commit: propose a Conventional Commits message, wait for approval, then commit.
- Stage files only when the user asks or when preparing a commit they requested.
- On hook failure, fix the cause and create a new commit. Do not use `--no-verify` unless the user explicitly requests it.

## Pre-commit gate

| Staged change | Required |
|---------------|----------|
| `web/**` code or config | `npm run build --workspace=web` |
| `api/**` only | No build or test script exists. Say so in the commit note. |
| Docs only (`*.md`, `ai/**`, `AGENTS.md`) | nothing |

## GitHub — `gh` CLI

| Do | Do not |
|----|--------|
| `gh` for pull requests, issues, and checks | GitHub MCP or `mcp_auth` for GitHub |
| `git push -u origin HEAD:refs/heads/<branch>` | Bare `git push` on a feature branch |

Any command that talks to GitHub (`git fetch`, `git push`, `git pull`, `gh`) needs unrestricted network on the first attempt. Local git (`status`, `diff`, `log`, `commit`, `branch`) stays local.

## Commit message rules

- Explain why, not the diff. `fix(api): reject an order with an empty basket` rather than `fix: add check`.
- Split unrelated concerns into separate commits.
- No tool attribution (`Made-with: Cursor`, `Co-Authored-By: Claude`, and similar).

## Pull requests

Use `gh`. Do not open a pull request unless the user asks. Prepare the title and body first.

1. Push with an explicit refspec, then confirm `git branch -vv` shows `[origin/<feature-branch>]`.
2. `gh pr create --base develop --head "<branch>" --title "<title>" --body "<description>"`.

Title: Conventional Commits, max 70 characters. Body:

```markdown
## Summary
- Key changes (what and why)

## Test plan
- [ ] Manual checks
```

If the branch closes a GitHub issue, the first body line is `Closes #<n>`. Diff against `develop`.
