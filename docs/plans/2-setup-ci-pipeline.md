# Plan: #2 Setup - CI Pipeline

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/2

## Context

Issue #1 added the check scripts (`check`, `lint`, `test:run`, `build`, …) and `CLAUDE.md`, but nothing runs them on GitHub. The only workflow is `.github/workflows/create-issues.yml`. Issue #2 adds a CI workflow so every pull request and every push to `main` runs the same checks as locally, and broken code does not reach `main`. Issue #3 (SonarQube and branch protection) will require this `ci` check.

## 1. Summary

Add `.github/workflows/ci.yml` with one job `ci` that runs on every pull request and every push to `main`, installs dependencies with `npm ci` and runs `npm run check`, `npm run lint`, `npm run test:run` and `npm run build`.

## 2. Acceptance criteria → tests

A GitHub Actions workflow cannot be tested with Vitest, so each criterion is checked by reading the workflow and by the real run on GitHub.

| #   | Criterion                                                    | Proof                                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `ci.yml` runs on every pull request and every push to `main` | Not a Vitest test. `on:` has `pull_request` (no branch filter) and `push: branches: [main]`; after `/open-pr`, `gh pr checks` shows a `ci` run for the PR's commit                                                                             |
| 2   | Job `ci` runs `npm ci`, `check`, `lint`, `test:run`, `build` | Not a Vitest test. The job id is `ci` and it has these five steps in this order; the GitHub run log shows each step passing (`gh run view --log` or the Actions tab)                                                                           |
| 3   | Check `ci` is green in this issue's PR                       | Not a Vitest test. After `/open-pr`, `gh pr checks <pr>` shows `ci` as pass. This can only be proven after pushing, so `/tdd-feature` proves it locally by running the same five commands (all exit 0) and `/open-pr` confirms the green check |

## 3. Files to change

- `.github/workflows/ci.yml` (new) – the workflow:
  - `name: ci`; `on: pull_request` and `push: branches: [main]`
  - `permissions: contents: read`
  - job `ci` on `ubuntu-latest`, steps: `actions/checkout@v6` (same version as `create-issues.yml`), `actions/setup-node@v6` with `node-version: 22` (the README minimum, Node.js 22.22 or newer) and `cache: npm`, then `npm ci`, `npm run check`, `npm run lint`, `npm run test:run`, `npm run build`
- No other files. `package-lock.json` already exists and is committed, so `npm ci` works as is.

## 4. Order of work

1. Criteria 1 and 2 – write `ci.yml` (triggers, then the `ci` job with its steps).
2. Local check – run `npm ci`, then `npm run check`, `npm run lint`, `npm run test:run`, `npm run build` (the CI steps) and `npm run format:check` (CLAUDE.md; also checks the YAML formatting); all must exit 0.
3. Criterion 3 – proven after `/open-pr` with `gh pr checks`.

## 5. Out of scope

- SonarQube, coverage upload and branch protection (issue #3).
- Running `format:check` or `coverage` in CI (not asked by the issue; see open questions).
- A Node version matrix, deployment, or changes to `create-issues.yml`.

## 6. Open questions

- Should CI also run `npm run format:check`? `CLAUDE.md` lists it as a check before a change is done, but the issue names only `check`, `lint`, `test:run` and `build`. Plan: leave it out to match the issue exactly.
- Node version: the plan uses Node 22 (README minimum). Your machine runs Node 24; both are supported by the installed tools.

## Verification

Locally: the five CI commands and `format:check` exit 0 on the branch. On GitHub: after `/open-pr`, `gh pr checks` shows `ci` passing for the PR.

## After approval

Branch `feature/2-setup-ci-pipeline` from an up-to-date `main`; save this plan as `docs/plans/2-setup-ci-pipeline.md`; commit only that file as `docs: add plan for #2`. Next step: `/tdd-feature docs/plans/2-setup-ci-pipeline.md`.
