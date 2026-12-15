# Plan: #1 Setup - Tooling and CLAUDE.md

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/1

## Context

The starter only has `dev`, `build`, `serve`, `check` and `test` (watch mode). Issue #1 adds the scripts that check every change (single test run, coverage, ESLint, Prettier) and a `CLAUDE.md` so the agent and the developer run the same checks. Issues #2 (CI) and #3 (SonarQube) build on these scripts and on `coverage/lcov.info`.

## 1. Summary

Add `test:run`, `coverage`, `lint`, `format` and `format:check` scripts (with `@vitest/coverage-v8`, ESLint flat config with `@eslint/js` + `typescript-eslint` + `eslint-plugin-sonarjs`, and Prettier), ignore `coverage/`, and write a short `CLAUDE.md` with the sections Stack, Commands, Conventions and Off limits.

## 2. Acceptance criteria → tests

This issue is tooling and configuration, not app behaviour, so the criteria are checked by running the commands, not by Vitest tests (a test that reads `package.json` would only repeat the config). Every check below is run and its output reported at the end of `/tdd-feature`.

| # | Criterion | How it is proven |
|---|-----------|------------------|
| 1 | `CLAUDE.md` has the four parts Stack, Commands, Conventions, Off limits | `grep -E '^## (Stack\|Commands\|Conventions\|Off limits)$' CLAUDE.md` returns 4 lines |
| 2 | Off limits contains the four required rules | Read the Off limits section: no `npm test` (watch mode), never change a test to make it pass, never lower a threshold / disable a rule to go green, only do what the current issue asks |
| 3 | `npm run test:run` runs all tests once | `npm run test:run` exits 0 and does not stay in watch mode |
| 4 | `npm run coverage` writes `coverage/lcov.info` | `npm run coverage && test -f coverage/lcov.info` |
| 5 | `npm run lint` checks the code with ESLint | `npm run lint` exits 0; a deliberately broken temp file (e.g. unused variable) makes it fail, then the temp file is deleted |
| 6 | `npm run format` / `npm run format:check` | `npm run format` then `npm run format:check` exits 0 |
| 7 | `coverage/` is in `.gitignore` | `git check-ignore coverage/lcov.info` prints the path |
| 8 | All scripts run without errors | Run `check`, `lint`, `test:run`, `coverage`, `format:check`, `build` in sequence; all exit 0 |

## 3. Files to change

- `package.json` / `package-lock.json` – add scripts `test:run` (`vitest run`), `coverage` (`vitest run --coverage`), `lint` (`eslint .`), `format` (`prettier --write .`), `format:check` (`prettier --check .`); add devDependencies `@vitest/coverage-v8` (matching vitest 2.x), `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-sonarjs`, `globals`, `prettier`.
- `vite.config.ts` – add `coverage` to the existing `test` block: `provider: "v8"`, `reporter: ["text", "lcov"]`, `include: ["src/**/*.{ts,tsx}"]`, exclude `src/**/*.test.{ts,tsx}`, `src/setupTests.ts`, `src/vite-env.d.ts`. No separate `vitest.config.ts`.
- `eslint.config.js` (new) – flat config: ignore `dist`, `coverage`; `@eslint/js` recommended, `typescript-eslint` recommended, `sonarjs` recommended; browser globals for `src/**/*.{ts,tsx}`.
- `.prettierignore` (new) – `dist`, `coverage`, `package-lock.json`.
- `.gitignore` – add `coverage/`.
- `CLAUDE.md` (new) – created with `/init`, then shortened to Stack, Commands, Conventions, Off limits.
- Any files `npm run format` reformats (formatting only, no content changes).

## 4. Order of work

1. Criterion 7 – `coverage/` in `.gitignore` (so no report is ever committed).
2. Criterion 3 – `test:run`.
3. Criterion 4 – `@vitest/coverage-v8`, coverage block, `coverage` script.
4. Criterion 5 – ESLint flat config and `lint`; fix any lint errors in existing `src/` files.
5. Criterion 6 – Prettier, `.prettierignore`, `format` / `format:check`; run `format` once.
6. Criteria 1 and 2 – `CLAUDE.md` (last, so the Commands section lists the real scripts).
7. Criterion 8 – run every script.

## 5. Out of scope

- CI workflow (issue #2), SonarQube and branch protection (issue #3).
- Coverage thresholds, React-specific ESLint plugins (react-hooks, jsx-a11y), pre-commit hooks.
- Any app code, components or tests for the user stories.

## 6. Open questions

- The working tree has untracked files not from this issue: `.claude/settings.json`, `settings.json` (root) and `docs/agent-security.md`. They stay untracked and are not committed on this branch unless you say otherwise.
- `npm run format` will reformat files that are not yet Prettier-clean (likely some `.github/templates/*.md`). Plan: let it reformat them once so `format:check` passes, as formatting-only changes.
