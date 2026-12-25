# workflows

Shared GitHub Actions for all of [@FrancesCoronel](https://github.com/FrancesCoronel)'s repos. Define once, call everywhere. ✨

Each repo keeps a tiny caller file. The real logic lives here, so a fix in this repo reaches every project at once.

Read the full docs, with a page per workflow, at [francescoronel-workflows.mintlify.site](https://francescoronel-workflows.mintlify.site). They live in [`docs/`](docs) and publish with [Mintlify](https://mintlify.com). Preview them with `npm i -g mint && cd docs && mint dev`.

## Start a new site

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FFrancesCoronel%2Fworkflows%2Ftree%2Fmain%2Ftemplates%2Fvercel-site)

The button copies [`templates/vercel-site`](templates/vercel-site) into a new GitHub repo of yours and puts it online. Pick a name, wait for the build, and you have a live site with Next.js, Tailwind and every check below already set up. Then open the new repo in Claude Code and describe your idea. The [guide](docs/new-site.mdx) has the details.

## What's inside

| Workflow | What it does |
| --- | --- |
| [`ci-node.yml`](.github/workflows/ci-node.yml) | Detects npm, pnpm or yarn, installs from the lockfile, then runs whichever of `lint`, `typecheck` (or `tsc --noEmit`), `test` and `build` the repo has. Audits production deps for high and critical vulns (npm and pnpm). |
| [`ci-markdown.yml`](.github/workflows/ci-markdown.yml) | For docs and awesome-list repos. Runs markdownlint, then checks links with lychee. On PRs it only checks the files the PR touches, so a new link gets verified without old rot blocking it. |
| [`dependabot-automerge.yml`](.github/workflows/dependabot-automerge.yml) | Runs only after CI passes. Squash-merges Dependabot patch and minor bumps. Major bumps get a `major-update` label, and anything that changes `.github/` (such as action bumps) gets a `workflow-update` label. Both get a comment and wait for a human, per the [approvals policy](APPROVALS.md). |
| [`coverage.yml`](.github/workflows/coverage.yml) | Runs `test:coverage` and reads the Istanbul `coverage-summary.json`. Fails below the `min` floor, and on PRs fails if lines, branches, functions or statements drop below the base branch. |
| [`web-quality.yml`](.github/workflows/web-quality.yml) | Builds and starts a web app, then runs axe-core at desktop and phone widths (zero WCAG 2 AA violations) and Lighthouse CI (performance 90+, accessibility, best practices and SEO 100). |
| [`security.yml`](.github/workflows/security.yml) | Dependency review on PRs (no new vulnerable deps at any severity), zizmor on the workflows, and gitleaks for committed secrets. |
| [`ci-shell.yml`](.github/workflows/ci-shell.yml) | ShellCheck on every shell script, for dotfiles and install scripts. |
| [`codeql.yml`](.github/workflows/codeql.yml) | CodeQL security scanning, with languages as an input. |
| [`community-triage.yml`](.github/workflows/community-triage.yml) | Labels PRs from outside contributors as `community` so they get a careful review. Off by default on public repos, see [Good to know](#good-to-know). |
| [`agent-readiness.yml`](.github/workflows/agent-readiness.yml) | Fails when `AGENTS.md` is missing, over its size budget, or names an `npm run` script or relative path that doesn't exist. With `site-url`, also warns when `/llms.txt` is missing or unlinked from the homepage, an agent user agent gets a 403, or the homepage has no `<h1>` and text without JavaScript, and keeps one `agent-readiness` issue open in the repo until those pass. |

## Add to a repo

1. Copy the files from [`templates/`](templates) into the repo's `.github/` folder:
   - `templates/workflows/pr.yml` → `.github/workflows/pr.yml` (Node CI + Dependabot auto-merge)
   - or `templates/workflows/pr-markdown.yml` → `.github/workflows/pr.yml` (Markdown CI + Dependabot auto-merge)
   - or `templates/workflows/pr-shell.yml` → `.github/workflows/pr.yml` (ShellCheck)
   - `templates/workflows/codeql.yml` → `.github/workflows/codeql.yml`
   - `templates/workflows/community.yml` → `.github/workflows/community.yml` (optional, needs a policy on public repos, see [Good to know](#good-to-know))
   - `templates/workflows/agent-readiness.yml` → `.github/workflows/agent-readiness.yml` (weekly, and on PRs that touch `AGENTS.md`)
   - `templates/dependabot.yml` → `.github/dependabot.yml`
2. Delete any old workflows that these replace.
3. In the repo's **Settings → General**, turn on **Allow auto-merge** and **Automatically delete head branches**.
4. Optional, for public repos: add a branch ruleset on `main` that requires the `ci / ci` check. Auto-merge will then also wait for any other required checks, such as Vercel.

A caller looks like this:

```yaml
jobs:
  ci:
    uses: FrancesCoronel/workflows/.github/workflows/ci-node.yml@v1

  dependabot:
    needs: ci
    uses: FrancesCoronel/workflows/.github/workflows/dependabot-automerge.yml@v1
    permissions:
      contents: write
      pull-requests: write
```

## Inputs

**`ci-node.yml`**

| Input | Default | |
| --- | --- | --- |
| `node-version` | `""` | Empty uses `.nvmrc` or `.node-version` if present, else Node 24 |
| `pnpm-version` | `""` | Empty reads `packageManager` from `package.json` |
| `working-directory` | `.` | For monorepos or apps in a subfolder |
| `typecheck` | `true` | Set `false` while a repo has known type errors |
| `extra-scripts` | `""` | More scripts to run, e.g. `lint:md` |
| `run-build` | `true` | Set `false` if the build needs secrets that Dependabot PRs can't read |
| `audit` | `true` | `npm audit --omit=dev` or `pnpm audit --prod`, failing on high and critical |

**`ci-markdown.yml`**

| Input | Default | |
| --- | --- | --- |
| `lint` | `true` | markdownlint-cli2 |
| `lint-globs` | `**/*.md`, skipping `.github` and `node_modules` | One glob per line, `#` to exclude. Without a `.markdownlint*` config, line length, inline HTML and first-line-heading rules are off |
| `links` | `true` | lychee link check |
| `lychee-args` | `""` | e.g. `--exclude linkedin.com` |

**`dependabot-automerge.yml`**

| Input | Default | |
| --- | --- | --- |
| `merge-method` | `squash` | `squash`, `merge` or `rebase` |
| `allow-major` | `false` | Auto-merge majors too (only for repos with strong tests). Changes in `.github/` still wait |

**`coverage.yml`**

| Input | Default | |
| --- | --- | --- |
| `script` | `test:coverage` | Must write an Istanbul json-summary (vitest `--coverage.reporter=json-summary`, jest `--coverageReporters=json-summary`) |
| `setup` | `""` | Command run after install, e.g. `npx playwright install --with-deps chromium` for browser tests |
| `summary-path` | `coverage/coverage-summary.json` | |
| `min` | `100` | Floor for every metric. A repo with few tests starts at `0` and raises it as tests land. The job summary says when the floor can go up |
| `target` | `100` | Shown in the job summary |
| `ratchet` | `true` | On PRs, also measure the base branch and fail on any drop |

With no `test:coverage` script the job counts coverage as 0% and warns, so `min: 0` passes and anything higher fails.

**`web-quality.yml`**

| Input | Default | |
| --- | --- | --- |
| `urls` | `/` | Paths to test, one per line |
| `build-script` / `start-script` | `build` / `start` | Empty `build-script` skips the build |
| `port` | `3000` | |
| `a11y` / `lighthouse` | `true` / `true` | |
| `a11y-standard` | `WCAG2AA` | |
| `lighthouse-preset` | `mobile` | `mobile` (a mid-range phone on slow 4G) or `desktop`. To gate both, call the workflow once per preset |
| `http2` | `false` | Run Lighthouse over HTTPS and HTTP/2 through a local proxy (self-signed certificate, on `port` + 443), like Vercel and most hosts serve production. Plain localhost is HTTP/1.1, which Lighthouse's phone simulation scores about 5 points lower. axe still uses plain localhost |
| `lighthouse-config` | `""` | Bring your own. A custom `lighthouserc.json` should leave out `startServerCommand`, since the server is already running |
| `performance-min` | `0.9` | Scores on shared runners move a few points between runs, so 1.0 would flake |
| `accessibility-min`, `best-practices-min`, `seo-min` | `1` | |

Secret `build-env`: optional dotenv lines written to `.env.local` before the build.

**`security.yml`**

| Input | Default | |
| --- | --- | --- |
| `dependency-review` | `true` | Needs the dependency graph. Private repos also need GitHub Advanced Security, so set `false` there |
| `fail-on-severity` | `low` | |
| `workflow-audit` | `true` | zizmor. Uses the repo's `zizmor.yml` if it has one; otherwise third-party actions must be SHA-pinned while `actions/*`, `github/*` and this repo's `@v1` may use tags |
| `zizmor-min-severity` | `medium` | |
| `secrets` | `true` | gitleaks. Scans full history on pushes and the PR merge commit on PRs |

**`ci-shell.yml`**

| Input | Default |
| --- | --- |
| `severity` | `style` |
| `exclude` | `""` (e.g. `SC1090,SC1091`) |

**`codeql.yml`**

| Input | Default |
| --- | --- |
| `languages` | `'["javascript-typescript","actions"]'` |
| `queries` | `""` (e.g. `security-and-quality`) |

**`agent-readiness.yml`**

| Input | Default | |
| --- | --- | --- |
| `agents-md-max-bytes` | `12288` | Size budget for `AGENTS.md`. Long how-tos belong in docs or skills it links to |
| `site-url` | `""` | Empty skips the site checks. Site checks only warn |
| `agent-user-agent` | ClaudeBot's user agent | Sent for the 403 check |
| `report-issue` | `true` | Outside PRs, failing site checks open or update one issue labelled `agent-readiness`, with the results as JSON, and close it once they pass. The caller grants `issues: write` |

## The quality bar

Every repo aims for the same bar. A gate that a repo can't meet yet starts where the repo is today and only moves up.

| | Gate | Bar |
| --- | --- | --- |
| Tests | `coverage.yml` | 100% lines, branches, functions and statements. Repos below that ratchet up and can never go down |
| Accessibility | `web-quality.yml` | Zero axe violations at WCAG 2 AA on every listed page, and a Lighthouse accessibility score of 100 |
| Performance | `web-quality.yml` | Lighthouse performance 90+, best practices and SEO 100 |
| Security | `security.yml`, `codeql.yml`, `ci-node.yml` audit | No new vulnerable deps, no high or critical vulns in production deps, no CodeQL alerts, no workflow findings, no committed secrets |

Coverage, accessibility and performance don't apply to Markdown and shell repos, so those run `security.yml` and their own linters.

## Who can merge

[APPROVALS.md](APPROVALS.md) says which PRs merge on their own and which wait for a person, for every repo that calls these workflows.

## Good to know

- **Dependabot PRs can't read Actions secrets.** Any job that needs one (an AI review, Sentry upload) should skip bot PRs with `if: github.event.pull_request.user.type != 'Bot'`, or it will fail on every bump.
- **Merges made by the workflow don't trigger other workflows.** GitHub won't start new runs from a `GITHUB_TOKEN` push. Deploys through the Vercel or Netlify apps are unaffected.
- **`community-triage.yml` needs a policy on public repos.** It runs on `pull_request_target`, which GitHub [blocks by default in public repos](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2) since December 2, 2026. Without a policy under **Settings → Actions → Policies** that allows the event for `community.yml`, every run fails at startup. A label is rarely worth that exception.
- **Private repos can call these** because this repo is public.
- **Callers pin to `@v1`.** Changes land on `main` first. Once they look good, push `main` to the `release` branch (`git push origin main:release`) or run the [Move v1 tag](.github/workflows/tag.yml) workflow by hand, and every repo picks them up on its next run. Breaking changes get a new `v2` tag instead.
- **Third-party actions are pinned to commit SHAs** (with the version in a comment). Dependabot bumps them monthly in one grouped PR.
- **This repo lints itself.** [`lint.yml`](.github/workflows/lint.yml) runs actionlint on the workflows and templates, plus the shared Markdown, security, CodeQL and agent-readiness checks, and Dependabot keeps the actions here up to date.

## Contributing

Fixes and hardening are welcome. See the [contributing guide](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md).

## Security

See the [security policy](SECURITY.md) for how to report a vulnerability.

## License

[MIT](LICENSE)
