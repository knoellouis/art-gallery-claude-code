---
name: tdd-feature
description: Implement an approved plan from docs/plans/ with strict test-driven development, one acceptance criterion at a time, then run all checks.
argument-hint: <path-to-plan-file>
disable-model-invocation: true
---

# Implement the plan in $ARGUMENTS with TDD

## Rules

- **The plan is the scope.** Do nothing that is not in the plan: no extra features, no unrelated refactoring, no "while I'm here" fixes. If you notice something worth doing, write it down for the final report instead.
- **Never change an existing test** (one that existed before this skill started) unless the approved plan explicitly says so. If an existing test fails or seems wrong, stop and ask the user.
- Use the test and check commands from the **Commands** section of `CLAUDE.md`. Do not guess commands.
- If the plan turns out to be wrong or incomplete, stop and ask the user instead of improvising.

## 0. Prepare

- Read the plan file `$ARGUMENTS` and `CLAUDE.md`.
- Check that the current branch is the feature branch for this plan, not `main`. If it is `main`, stop.
- Run the test command once to know the starting state. If tests already fail, stop and report.

## 1. For each acceptance criterion, in the plan's order

**Red**
1. Write the test(s) the plan assigns to this criterion. Only these tests.
2. Run them once.
3. Check that they fail **for the right reason**: the assertion about the missing behaviour fails – not a typo, a wrong import, a syntax error or a broken setup. If it fails for the wrong reason, fix the test and run again.

**Green**
4. Write the minimal application code that makes the test pass. Nothing more.
5. Run the test again. Repeat step 4–5 until it passes. Also make sure previously passing tests still pass.

**Refactor**
6. Clean up the code you just wrote (names, duplication, types) without changing behaviour. Run the tests again; they must stay green.

7. Briefly tell the user which criterion is done and move on to the next one.

## 2. Run all checks

When every criterion is done, run **every** check listed in the Commands section of `CLAUDE.md` (for example tests, lint, type check, format check, build). Fix failures that come from your changes and run the checks again until all pass.

## 3. Report

Report:
- each acceptance criterion with the test(s) that cover it and whether it passes,
- the result of each check (with the command used),
- anything you noticed but did not do because it was not in the plan.

Do not commit, push or open a pull request – that is `/open-pr`.
