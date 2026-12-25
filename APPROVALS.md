# Approvals

Which pull requests can merge on their own, and which wait for a person. This covers every repo that calls the workflows here. When in doubt, a PR waits.

## Who merges what

| PR | Merges on its own? | Who approves |
| --- | --- | --- |
| Dependabot, patch or minor | ✅ Yes, once every check the job `needs` is green | Nobody |
| Dependabot, major | ❌ No, except in the [repos below](#repos-that-differ) that allow it | A maintainer, after reading the changelog |
| Dependabot, anything that changes a file in `.github/` | ❌ No, even a patch bump of an action | A maintainer |
| Other bots, such as ImgBot | ❌ No | A maintainer |
| Community (anyone without write access) | ❌ No | A maintainer |
| Maintainers | ❌ No, but they can merge their own or turn on GitHub's auto-merge for one PR | The author, once checks are green |
| AI agents, whichever account opens the PR | ❌ No | A maintainer, unless that repo's `AGENTS.md` lets agents merge |

A maintainer is Frances, or Febin on apprenticeships.

## Always needs a person

These hold for every author and every repo:

- **Workflows.** Actions run with the repo's tokens and secrets, so a bad version could leak them. That includes version bumps of actions.
- **Secrets.** Any change to how a key or token is read, stored or passed around.
- **A failing, cancelled or skipped required check.** Fix it or find out why first. Not running isn't passing.

## Repos that differ

| Repo | What's different |
| --- | --- |
| [apprenticeships](https://github.com/FrancesCoronel/apprenticeships) | Febin reviews (set in `CODEOWNERS`). Dependabot majors merge on their own (`allow-major: true`). |
| [francescoronel.com](https://github.com/FrancesCoronel/francescoronel.com) | Dependabot majors merge on their own (`allow-major: true`). Agents may merge after the steps in its `AGENTS.md`. |
| quipu | Every merge to `main` publishes a release, including Dependabot's. Agents never merge. |
| [dotfiles](https://github.com/FrancesCoronel/dotfiles) and [FrancesCoronel](https://github.com/FrancesCoronel/FrancesCoronel) | Dependabot only bumps actions there, so nothing merges on its own. |
| workflows (this repo) | Action bumps wait. Patch and minor bumps in `templates/vercel-site/` merge on their own, so new sites start up to date. Merging releases nothing: moving the `v1` tag is a separate step that needs Frances's go-ahead. |

A repo that isn't listed follows the first table. To add an exception, update this file along with that repo's caller file.

## How it's enforced

[`dependabot-automerge.yml`](.github/workflows/dependabot-automerge.yml) is the only thing that merges a PR by itself. It ignores every author except Dependabot, and it runs only after the jobs its caller lists in `needs`.

- **Majors** get a `major-update` label and a comment, then wait.
- **Changes in `.github/`** get a `workflow-update` label and a comment, then wait. `allow-major` doesn't override this.
- **Bumps it can't classify** as patch, minor or major wait too.

It judges the whole PR by its files and version bump, so a commit someone adds to a Dependabot PR merges with it. Put unrelated work in its own PR.

The rest of this policy is a rule for people and agents. No workflow checks it.
