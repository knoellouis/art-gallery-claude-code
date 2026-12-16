# Plan: #3 Setup - SonarQube Cloud and Branch Protection

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/3

## Context

Issue #1 added `npm run coverage` (writes `coverage/lcov.info`) and issue #2 added the `ci` workflow. Nothing checks code quality yet, and `main` can be pushed to and merged into without green checks. Issue #3 adds a SonarQube Cloud analysis of every pull request (with test coverage, and test files marked as tests) and protects `main` so that `ci` and the quality gate must pass before merging. This is the last setup issue before the user stories.

## 1. Summary

Add `sonar-project.properties` and `.github/workflows/sonar.yml` (checkout with `fetch-depth: 0`, `npm ci`, `npm run coverage`, then the SonarQube Cloud scan with `SONAR_TOKEN`). The browser steps (SonarQube Cloud project, `SONAR_TOKEN` secret, branch protection) are done by you.

## 2. Acceptance criteria → tests

None of these criteria can be tested with Vitest: they are external services and repository settings. Each is checked as below.

| #   | Criterion                                                               | Proof                                                                                                                                                                                                                                                                                         |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | SonarQube Cloud analyzes every PR; the quality gate shows up as a check | `sonar.yml` runs on `pull_request` and `push` to `main`. After `/open-pr`: `gh pr checks <pr>` lists the `sonar` job and the quality gate check (SonarQube Cloud Code Analysis) as pass                                                                                                       |
| 2   | Test coverage shows up in SonarQube Cloud                               | `npm run coverage` runs before the scan and `sonar.javascript.lcov.reportPaths=coverage/lcov.info`. Checked locally (`coverage/lcov.info` exists after `npm run coverage`) and in the scan log ("Analysing … lcov.info"); you confirm a coverage value (not "—") on the PR in SonarQube Cloud |
| 3   | Test files are marked as tests, not source code                         | `sonar.tests=src`, `sonar.test.inclusions=src/**/*.test.ts,src/**/*.test.tsx`, and the same patterns in `sonar.exclusions`. You confirm in SonarQube Cloud (Code tab / measures) that `src/App.test.tsx` is counted as a test file                                                            |
| 4   | `main` is protected: `ci` and the quality gate required, no approvals   | You set it in the browser. I check it with `gh api repos/knoellouis/art-gallery-claude-code/branches/main/protection` (or the rulesets API) and report the required checks and the approval count                                                                                             |

## 3. Files to change

- `sonar-project.properties` (new):
  - `sonar.organization=knoellouis`, `sonar.projectKey=knoellouis_art-gallery-claude-code` (defaults; you confirm or correct them during the SonarQube Cloud setup)
  - `sonar.sources=src`, `sonar.tests=src`
  - `sonar.test.inclusions=src/**/*.test.ts,src/**/*.test.tsx` and `sonar.exclusions=src/**/*.test.ts,src/**/*.test.tsx` (so a test file is never also indexed as source)
  - `sonar.javascript.lcov.reportPaths=coverage/lcov.info`
  - `sonar.coverage.exclusions=src/index.tsx,src/setupTests.ts,src/vite-env.d.ts` (entry and setup files without tests)
- `.github/workflows/sonar.yml` (new): `name: sonar`; `on: pull_request` and `push: branches: [main]`; `permissions: contents: read`; job `sonar` on `ubuntu-latest`: `actions/checkout@v6` with `fetch-depth: 0`, `actions/setup-node@v6` (Node 22, `cache: npm`), `npm ci`, `npm run coverage`, then `SonarSource/sonarqube-scan-action` (latest major, checked on GitHub before use) with `env: SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}`.
- No app code, tests or other config files.

## 4. Order of work

0. **You (browser), before `/tdd-feature`:** create the SonarQube Cloud organization and project (import the GitHub repo), switch off Automatic Analysis, create a token and add it as the GitHub secret `SONAR_TOKEN`. Never paste the token into a prompt. Tell me the organization and project keys if they differ from the defaults. I check the secret exists with `gh secret list` (shows the name only).
1. Criteria 2 and 3 – `sonar-project.properties` (coverage path, test/source split, coverage exclusions); run `npm run coverage` locally and check `coverage/lcov.info`.
2. Criterion 1 – `sonar.yml`; run the CLAUDE.md checks (`check`, `lint`, `test:run`, `format:check`, `build`).
3. Criterion 1 on GitHub – after `/open-pr`, `gh pr checks` shows the `sonar` job and the quality gate passing; you confirm coverage and test files in SonarQube Cloud (criteria 2 and 3).
4. **You (browser), after `ci` and the quality gate ran at least once:** protect `main` – require status checks `ci` and the quality gate check, no required approvals. Then I check it with `gh api` (criterion 4) before the PR is merged.

## 5. Out of scope

- Changes to `ci.yml` (no `format:check`, concurrency or timeout there).
- Coverage thresholds or a custom quality gate (the default "Sonar way" gate stays).
- Fixing issues SonarQube Cloud reports on existing code, unless the quality gate fails because of them (then stop and ask).
- Creating the SonarQube Cloud project, the token, the secret or the branch protection (you do these in the browser).

## 6. Open questions

- Organization and project keys: the plan uses `knoellouis` / `knoellouis_art-gallery-claude-code`. Correct them if SonarQube Cloud shows different keys.
- The exact name of the quality gate check (usually "SonarCloud Code Analysis" / "SonarQube Cloud Code Analysis") is only known after the first run; use the name shown in the PR when you set the branch protection.

## Verification

- Locally: `npm run coverage` writes `coverage/lcov.info`; `npm run check`, `lint`, `test:run`, `format:check`, `build` exit 0.
- GitHub: `gh pr checks <pr>` shows `ci`, `sonar` and the quality gate as pass.
- SonarQube Cloud (you): the PR analysis shows a coverage value and `App.test.tsx` as a test file.
- Branch protection: `gh api` shows the two required checks and no required approvals.

## After approval

Branch `feature/3-setup-sonarqube-cloud-branch-protection` from an up-to-date `main`; save this plan as `docs/plans/3-setup-sonarqube-cloud-branch-protection.md` (formatted with Prettier so `format:check` passes); commit only that file as `docs: add plan for #3`. Next step: your browser setup (step 0), then `/tdd-feature docs/plans/3-setup-sonarqube-cloud-branch-protection.md`.
