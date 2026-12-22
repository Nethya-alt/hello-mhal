# Hello MHAL

A small app for practicing the full loop: spec, verify, plan, build, test, release.

## Start here
You need Git, Node.js 22 or newer, the GitHub CLI (`gh`) and Claude Code.

```
npm ci
npm run setup:browser
npm run check
npm run dev
```

Then open Claude Code in this folder and run `/tour`.

## Who runs what
| Role | Command | Output |
|---|---|---|
| Lead | `/spec` | A spec in `docs/specs/` |
| Builder | `/build-plan` | A plan in `docs/plans/`, then a PR |
| Tester | `/verify`, in a fresh session | Browser tests in `tests/e2e/` |

## Environments
- **Your laptop:** `npm run dev`
- **Pull request:** CI runs every test. The tester runs the branch with `gh pr checkout NUMBER`
- **Production:** the lead runs the Release workflow from `main`, which publishes `site/` to GitHub Pages

One repo, one `main` branch. No separate dev, test or prod repos.
