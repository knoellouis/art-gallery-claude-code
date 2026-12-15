---
name: create-issue
description: Turn a feature idea into a GitHub issue in the project's issue format (value proposition, acceptance criteria, tasks). Shows a draft and only creates the issue after the user agrees.
argument-hint: <your idea>
disable-model-invocation: true
---

# Create an issue from this idea: $ARGUMENTS

## 1. Learn the format

- Read two or three issue templates in `.github/templates/` (e.g. `04-gallery-page.md`) to match their structure, tone and level of detail.
- If an idea in `.github/templates/ideas/` matches, read it too.
- Look at the relevant code just enough to write realistic tasks (file names, existing types and components). Do not change any files.

## 2. Draft the issue

Write the draft in this format:

```markdown
# <Short title>

<One or two sentences describing the feature.>

## Value Proposition

**As an** <role>

**I want to** <goal>

**so that** <benefit>.

## Acceptance Criteria

- [ ] <observable, testable behaviour>
- [ ] ...

## Tasks

- [ ] <concrete implementation step>
- [ ] ...
```

Guidelines:
- Acceptance criteria describe behaviour a user can observe and a test can check – not implementation details. One behaviour per line.
- Tasks are concrete steps that follow the existing code structure.
- Keep the scope small enough for one pull request. If the idea is too big, propose splitting it.

## 3. Ask for approval

Show the full draft (title and body) to the user and ask whether to create it or what to change. Revise until the user explicitly agrees.

**Do not run `gh issue create` before the user agrees.**

## 4. Create the issue

Write the body (without the `# Title` line) to a temporary file and run:

`gh issue create --title "<title>" --body-file <temp file>`

Report the issue number and URL, and suggest `/plan-feature <number>` as the next step.
