# CLAUDE.md

Art gallery app (Recap Project 6): Spotlight, Gallery, Favorites and Details pages for art pieces from `https://example-apis.vercel.app/api/art`. Work is driven by GitHub issues, one branch and one pull request per issue.

## Stack

- React 19 + TypeScript (strict), built with Vite
- React Router (`BrowserRouter` in `src/index.tsx`), SWR for data fetching
- Vitest + React Testing Library + jsdom, configured in the `test` block of `vite.config.ts` (no `vitest.config.ts`)
- ESLint flat config (`eslint.config.js`: `@eslint/js`, `typescript-eslint`, `eslint-plugin-sonarjs`), Prettier (`.prettierrc.json`)
- Node.js 22.22 or newer

## Commands

- `npm run dev` – start the dev server (port 3000)
- `npm run test:run` – run all tests once
- `npm run coverage` – run all tests once with coverage; writes `coverage/lcov.info`
- `npm run lint` – ESLint
- `npm run check` – TypeScript type check
- `npm run format` – format all files with Prettier
- `npm run format:check` – check formatting
- `npm run build` – production build

Before reporting a change as done, run: `npm run check`, `npm run lint`, `npm run test:run`, `npm run format:check`, `npm run build`.

## Conventions

- Components and their tests are `.tsx` files in `src/`; a test sits next to its component as `Name.test.tsx`.
- Tests use Vitest globals (`describe`, `it`, `expect`, `vi` without imports) and query by role or visible text, like a user would.
- Test-driven: write the failing test first, then the minimal code to pass it.
- Plans live in `docs/plans/<issue>-<slug>.md`; branches are named `feature/<issue>-<slug>`.
- UI work (components, markup, CSS, copy) follows the `gallery-design` skill in `.claude/skills/gallery-design/`.
- Commit messages follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).

## Off limits

- Never run `npm test`: it starts Vitest in watch mode and does not exit. Use `npm run test:run`.
- Never change a test to make it pass. If a test seems wrong, stop and ask.
- Never lower a threshold or disable a rule (ESLint, TypeScript, coverage, quality gate) to make a check green.
- Only do what the current issue asks for. Note anything else for later instead of doing it.
- Never read or commit `.env` files or secrets.
