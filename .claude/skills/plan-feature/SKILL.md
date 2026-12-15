---
name: plan-feature
description: Read a GitHub issue, explore the relevant code and present a test-first implementation plan. After approval, create the feature branch, save the plan to docs/plans/ and commit it.
argument-hint: <issue-number>
disable-model-invocation: true
---

# Plan a feature for issue #$ARGUMENTS

You are planning, not implementing. **Do not write or change application code or tests in this skill.**

## 1. Enter Plan mode

If you are not already in Plan mode, enter it now. Stay in Plan mode until the user approves the plan.

## 2. Understand the issue

- Run `gh issue view $ARGUMENTS` and read the title, value proposition, acceptance criteria and tasks.
- If the issue does not exist or has no acceptance criteria, stop and tell the user.

## 3. Explore the code

- Read `CLAUDE.md` (especially the **Commands** section) and the parts of `README.md` that matter for this issue.
- Find and read the files this issue touches: existing components, types, routes, tests and test setup.
- Note existing patterns (naming, file layout, styling, how tests are written) so the plan follows them.

## 4. Present the plan

Present the plan with these sections:

1. **Summary** – one or two sentences on what will be built.
2. **Acceptance criteria → tests** – a table with one row per acceptance criterion: the criterion, the test file, and the test name (`it(...)`) that will prove it. Every criterion needs at least one test. If a criterion cannot reasonably be tested automatically, say so and say how it will be checked instead.
3. **Files to change** – every file that will be created or modified, with one line on why.
4. **Order of work** – the criteria in the order they will be implemented with TDD.
5. **Out of scope** – what this issue deliberately does not do.
6. **Open questions** – anything unclear in the issue or the code. If there are none, write "None".

Then ask the user to approve the plan or request changes. Revise until approved.

## 5. After approval – exactly three steps, then stop

Derive `<slug>` from the issue title: lowercase, words joined with `-`, only `a-z`, `0-9` and `-`, at most about five words (e.g. `gallery-page`).

1. Create and switch to the branch: `git switch -c feature/$ARGUMENTS-<slug>` (start from an up-to-date `main`; if the working tree has unrelated changes, stop and ask).
2. Save the approved plan, exactly as approved, to `docs/plans/$ARGUMENTS-<slug>.md`. Start the file with a heading `# Plan: #$ARGUMENTS <issue title>` and a link to the issue.
3. Commit only that file: `git add docs/plans/$ARGUMENTS-<slug>.md` and `git commit -m "docs: add plan for #$ARGUMENTS"`.

Then **stop**. Do not push, do not write tests, do not write application code. Tell the user the branch name and the plan path, and that the next step is `/tdd-feature docs/plans/$ARGUMENTS-<slug>.md`.
