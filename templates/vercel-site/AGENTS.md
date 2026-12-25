# AGENTS.md

Guidance for AI coding agents (Claude Code, Copilot, Codex, and others) working in this repository.

## First change in a new project

If `src/data/site.json` still says "New project", this repo is a fresh copy of the [starter](https://github.com/FrancesCoronel/workflows). In your first pull request, along with whatever was asked for:

1. Set the name and description in `src/data/site.json`, and at the top of `README.md`.
2. Set `name` in `package.json`, then run `npm install` so the lockfile matches.
3. Replace the placeholder home page in `src/app/page.tsx`. Change the look in `src/app/globals.css`, `src/app/icon.svg` and `src/app/opengraph-image.tsx` if the idea calls for it.
4. Delete this section.

## Stack

Next.js App Router, React, TypeScript, Tailwind 4, npm, hosted on Vercel. Node version is in `.nvmrc`. npm is the only package manager.

| Path | What's there |
| --- | --- |
| `src/data/site.json` | Site name and description, used everywhere |
| `src/lib/site.ts` | The site's address and the list of public pages |
| `src/app/globals.css` | Colour tokens, light and dark |
| `src/app/fonts.ts` | The typeface |
| `src/components/` | Shared components, each with a story beside it |
| `e2e/` | Playwright tests |

Imports use the `@/` alias for `src/`.

## Rules

- Style only with the tokens in `src/app/globals.css`. ESLint rejects hex values and Tailwind's stock colours in `src/`.
- Adding a page: also add it to `pages` in `src/lib/site.ts`, to `paths` in `e2e/smoke.spec.ts` and to `urls` in `.github/workflows/pr.yml`.
- Check UI at phone width first, in light and dark.
- Never read, edit or commit `.env.local`. List new variables in `.env.example` with no values.
- Work on a branch and open a pull request. Merging to `main` deploys to production, so agents don't merge.

## Checks

Run these before opening a pull request. CI runs the same ones through [FrancesCoronel/workflows](https://github.com/FrancesCoronel/workflows).

```bash
npm run lint
npm run typecheck
npm run test:coverage   # 100% of src/
npm run build
npm run test:e2e        # needs the build
```
