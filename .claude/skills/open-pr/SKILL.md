---
name: open-pr
description: Run all checks, commit the work in small clear commits, push the feature branch and open a pull request that closes the given issue.
argument-hint: <issue-number>
disable-model-invocation: true
---

# Open a pull request for issue #$ARGUMENTS

**Claim nothing you did not check.** Every statement in commits and the PR description must be backed by a command you actually ran in this session or by code you actually read.

## 1. Check the branch

- Run `git branch --show-current`. If it is `main`, **stop** and tell the user to switch to the feature branch.
- Run `git status` and `git diff main...HEAD --stat` to see what is on the branch and what is uncommitted.

## 2. Run all checks

- Run **every** check from the **Commands** section of `CLAUDE.md`.
- If any check fails, stop and report it. Do not open a pull request with failing checks, and do not "fix" tests to make them pass.

## 3. Commit in small steps

- Group the uncommitted changes into small, logical commits (e.g. a type, a component with its test, styling, docs). Stage files explicitly by path – never `git add -A` or `git add .` blindly.
- Write clear messages in the imperative mood with a conventional prefix, e.g. `feat: show art piece list on /art-pieces`, `test: cover gallery loading state`, `docs: ...`.
- Never commit secrets (`.env`, credentials) or unrelated files. If you are unsure whether a file belongs in this PR, ask.

## 4. Push

- `git push -u origin <current-branch>`.

## 5. Create the pull request

- Read the issue with `gh issue view $ARGUMENTS` to get its title and acceptance criteria.
- Create the PR with `gh pr create --base main` and a body in this format:

```markdown
Closes #<n>

## Summary

<2–4 bullet points on what changed and why>

## How I tested

<the exact check commands you ran in step 2 and their results, plus any manual check you actually did>

## Acceptance criteria

- [x] <criterion> – covered by `<test file>` › `<test name>`
- [ ] <criterion that is not verified> – <why>
```

- Tick a criterion only if a test or a check you ran proves it. Leave it unticked and explain otherwise.

## 6. Report

Give the user the PR URL and a one-line summary. Suggest running the `reviewer` agent (or `/code-review`, but not both) on the branch.
