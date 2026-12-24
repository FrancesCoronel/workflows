# AGENTS.md

Guidance for AI coding agents (Claude Code, Copilot, Codex, and others) working in this repository.

## What this repo is

Reusable GitHub Actions workflows that Frances's other repos call. A change here reaches every caller, so keep changes small and backward compatible.

## Layout

| Path | What's there |
| --- | --- |
| `.github/workflows/` | The reusable workflows (`on: workflow_call`), plus `lint.yml` (this repo's own checks) and `tag.yml` (moves `v1`) |
| `templates/workflows/` | Caller files to copy into another repo's `.github/workflows/` |
| `templates/dependabot.yml` | Dependabot config to copy into another repo's `.github/` |
| `templates/vercel-site/` | Starter for new sites on Vercel, copied into a new repo by the Deploy button in the README. A full Next.js app with its own `AGENTS.md`. Keep it small, and keep the path: the button links to it |
| `APPROVALS.md` | Which PRs can merge on their own, in every repo. Must match `dependabot-automerge.yml` |
| `README.md` | What each workflow does, its inputs, and the quality bar |
| `docs/` | Mintlify docs site: `docs.json` plus a page per workflow in `docs/workflows/`. Check with `mint validate` and `mint broken-links` from `docs/` |

## Rules

- Pin third-party actions to a full commit SHA with the version in a comment. `actions/*` and `github/*` may use tags.
- Every workflow declares `permissions`, as narrow as the job allows. A new permission in a reusable workflow breaks every caller that doesn't grant it, so treat it as a breaking change.
- Never interpolate untrusted input (PR titles, branch names, issue text) into a `run:` script. Pass it through `env:`.
- Never print secrets to the logs.
- If you add or rename an input, update the README's Inputs tables, the workflow's page in `docs/workflows/`, and `templates/`.
- Existing `@v1` callers must keep working. A breaking change needs a `v2` tag.

## Check a change

```bash
actionlint .github/workflows/*.yml templates/workflows/*.yml templates/vercel-site/.github/workflows/*.yml
```

For the starter, run the checks in its own `AGENTS.md` from `templates/vercel-site/`.

`lint.yml` runs both, plus the shared Markdown, security, CodeQL and agent-readiness workflows against this repo. For a behavior change, also point one caller at your branch (`uses: FrancesCoronel/workflows/.github/workflows/<file>.yml@<branch>`) in a draft PR: `dotfiles` for shell, `quipu` for Node, `FrancesCoronel` for Markdown.

## Releases

Merging to `main` releases nothing. Callers follow the `v1` tag, which moves when the `release` branch is pushed or `tag.yml` is run by hand. Don't move it without Frances's go-ahead. `dotfiles` pins a commit SHA instead of `v1`, so it needs its own bump.
