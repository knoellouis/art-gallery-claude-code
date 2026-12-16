# Plan: #1 Setup - Tooling and CLAUDE.md

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/1

## Context

The starter only has the scripts `dev`, `build`, `serve`, `check` and `test` (Vitest in watch mode). There are no tests, no coverage, no ESLint, no Prettier install (only `.prettierrc.json`) and no `CLAUDE.md`. Issue #1 adds the scripts that check every change and a `CLAUDE.md`, so that the agent and the developer run the same checks. Issues #2 (CI) and #3 (SonarQube) depend on these scripts and on `coverage/lcov.info`.

## 1. Summary

Add the scripts `test:run`, `coverage`, `lint`, `format` and `format:check` (Vitest + `@vitest/coverage-v8` with the lcov reporter, ESLint flat config with `@eslint/js`, `typescript-eslint` and `eslint-plugin-sonarjs`, and Prettier), ignore `coverage/`, add one smoke test so the test and coverage scripts have something real to run, and write a short `CLAUDE.md` with the parts Stack, Commands, Conventions and Off limits.

## 2. Acceptance criteria → tests

Most criteria are about tooling, not app behaviour. One Vitest smoke test proves the test scripts really run a test; the rest are checked by running the command and reporting its output.

| #   | Criterion                                                | Proof                                                                                                                                                                                                                                |
| --- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `CLAUDE.md` has Stack, Commands, Conventions, Off limits | Not a Vitest test. `grep -cE '^## (Stack\|Commands\|Conventions\|Off limits)$' CLAUDE.md` prints `4`                                                                                                                                 |
| 2   | Off limits has the four required rules                   | Not a Vitest test. Read the Off limits section and confirm: never `npm test` (watch mode); never change a test to make it pass; never lower a threshold or disable a rule to make a check green; only do what the current issue asks |
| 3   | `npm run test:run` runs all tests once                   | `src/App.test.tsx` → `it("renders the Art Gallery heading")`. Watch it fail first (red), then `npm run test:run` reports 1 passed and exits without staying in watch mode                                                            |
| 4   | `npm run coverage` writes `coverage/lcov.info`           | Same test runs under `npm run coverage`; then `test -s coverage/lcov.info` and it lists `src/App.tsx`                                                                                                                                |
| 5   | `npm run lint` checks the code with ESLint               | `npm run lint` exits 0 on the repo; a temporary file with an unused variable makes it exit 1; the temporary file is then deleted                                                                                                     |
| 6   | `npm run format` / `format:check` with Prettier          | `npm run format`, then `npm run format:check` exits 0                                                                                                                                                                                |
| 7   | `coverage/` is in `.gitignore`                           | `git check-ignore coverage/lcov.info` prints the path                                                                                                                                                                                |
| 8   | All scripts run without errors                           | `npm run check && npm run lint && npm run test:run && npm run coverage && npm run format:check && npm run build` exits 0                                                                                                             |

## 3. Files to change

- `package.json`, `package-lock.json` – scripts `test:run` (`vitest run`), `coverage` (`vitest run --coverage`), `lint` (`eslint .`), `format` (`prettier --write .`), `format:check` (`prettier --check .`); devDependencies `@vitest/coverage-v8` (same major as vitest, 2.x), `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-sonarjs`, `globals`, `prettier`. `test` stays as it is.
- `vite.config.ts` – add `coverage` inside the existing `test` block: `provider: "v8"`, `reporter: ["text", "lcov"]`, `include: ["src/**/*.{ts,tsx}"]`, `exclude: ["src/**/*.test.{ts,tsx}", "src/setupTests.ts", "src/vite-env.d.ts"]`. No `vitest.config.ts`.
- `eslint.config.js` (new) – flat config: ignores `dist` and `coverage`; `js.configs.recommended`, `tseslint.configs.recommended`, `sonarjs.configs.recommended`; browser globals for `src/**/*.{ts,tsx}`.
- `.prettierignore` (new) – `dist`, `coverage`, `package-lock.json`.
- `.gitignore` – add `coverage/`.
- `src/App.test.tsx` (new) – the smoke test for criteria 3 and 4 (render `<App />`, expect heading "Art Gallery"). Uses globals and Testing Library as set up in `src/setupTests.ts`.
- `CLAUDE.md` (new) – start with `/init`, then cut it down to the four parts. Commands lists every script and says to use `npm run test:run`, never `npm test`.
- Files that `npm run format` reformats (formatting only).

## 4. Order of work

1. Criterion 7 – `coverage/` in `.gitignore`.
2. Criterion 3 – `test:run` script, then the smoke test (red → green; `App.tsx` already renders the heading, so red is checked by first asserting against a wrong text, never by changing `App.tsx`).
3. Criterion 4 – coverage dependency, config and `coverage` script.
4. Criterion 5 – ESLint config and `lint`; fix any errors it finds in `src/`.
5. Criterion 6 – Prettier, `.prettierignore`, `format` / `format:check`; run `format` once.
6. Criteria 1 and 2 – `CLAUDE.md`, last, so Commands lists the real scripts.
7. Criterion 8 – run every script in one go.

## 5. Out of scope

- CI workflow (issue #2), SonarQube and branch protection (issue #3).
- Coverage thresholds, React ESLint plugins (react-hooks, jsx-a11y), pre-commit hooks.
- App features, components or tests for the user stories (beyond the one smoke test).
- The untracked `settings.json`, `.claude/settings.json` and `docs/agent-security.md`: left untouched and not committed.

## 6. Open questions

- Is the smoke test `src/App.test.tsx` fine? It is not named in the issue, but without it `test:run` and `coverage` run zero tests and criteria 3 and 4 prove little. It will be replaced or extended by the Gallery Page story.
- `npm run format` may reformat existing files (for example `.github/templates/*.md`, `README.md`). Plan: accept these formatting-only changes so `format:check` passes.

## After approval

The branch `feature/1-setup-tooling-and-claude-md` already exists with the earlier plan. This plan replaces `docs/plans/1-setup-tooling-and-claude-md.md` on that branch and is committed as `docs: update plan for #1`. Then stop; next step is `/tdd-feature docs/plans/1-setup-tooling-and-claude-md.md`.
