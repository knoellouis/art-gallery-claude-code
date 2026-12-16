# Plan: #13 Bonus - Testing Components

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/13

## Context

Issue #13 asks for automated tests of the core components (Spotlight, art piece preview and list, navigation, details). Because issues #4–#12 were built test-first, almost all of this already exists: every component in `src/components/` except `ArtPieceDetailsPage` has its own `Name.test.tsx`, `App.test.tsx` covers the pages end to end, and coverage is 100% for every app file (only `index.tsx` and `types.ts`, which have no logic, are at 0%). This issue is therefore mainly an **audit**: map each task to the tests that already cover it, and add tests only where a core component has no test of its own. No application code changes.

## 1. Summary

Document which existing tests cover each task of the issue, and add one new component test file, `src/components/ArtPieceDetailsPage.test.tsx`, for the only component without its own tests (today it is only tested through `App`). No production code changes.

## 2. Acceptance criteria → tests

Criterion: "Automated tests cover the core components, ensuring they render and function as expected."

| Task                   | Component                         | Covered by (existing unless marked new)                                                                                                                                                                                                                                                                  |
| ---------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spotlight              | `SpotlightPage`                   | `SpotlightPage.test.tsx`: `shows the image of the selected art piece`, `shows the artist's name of the selected art piece`, `keeps the same art piece when it re-renders`, `shows a favorite button for the spotlight piece`; `getRandomArtPiece.test.ts`                                                |
| Preview and list       | `ArtPiecePreview`, `ArtPieceList` | `ArtPiecePreview.test.tsx`: `shows the title as a heading`, `shows the image with the title and artist as alt text`, `shows the artist's name`; `ArtPieceList.test.tsx`: `renders one list item per art piece`, `links each art piece to its details page`, `shows a favorite button for each art piece` |
| Navigation links       | `Navigation`                      | `Navigation.test.tsx`: links to `/`, `/art-pieces`, `/favorites` and the highlighted (active) link on each of those pages (6 tests)                                                                                                                                                                      |
| Details                | `ArtPieceDetails`                 | `ArtPieceDetails.test.tsx`: title, image, artist/year/genre (`it.each`), back link, favorite button, comments + form, color palette (9 tests)                                                                                                                                                            |
| Details (page by slug) | `ArtPieceDetailsPage`             | **new** `ArtPieceDetailsPage.test.tsx` (below)                                                                                                                                                                                                                                                           |

New tests in `src/components/ArtPieceDetailsPage.test.tsx` (rendered in `MemoryRouter` with a `Route path="/art-pieces/:slug"`, like the issue hint):

- `it("shows the art piece that matches the slug in the URL")` – two pieces, URL `/art-pieces/the-harvesters` → heading "The Harvesters", not "Wheat Field with Cypresses".
- `it("shows Art piece not found for an unknown slug")`.
- `it("passes the favorite status and toggles it with the slug")` – `isFavorite` mock returns `true` for the slug → button pressed; click → `onToggleFavorite` called with `"the-harvesters"`.
- `it("shows the comments of the art piece and adds a comment with the slug")` – `getComments` returns one comment → shown; submit "So calm." → `onAddComment` called with `("the-harvesters", "So calm.")`.

**TDD note:** these tests cover code that already works, so they will pass when first run. As in the earlier issues, each new test is proven by a deliberate-failure run (e.g. using a fixed slug instead of the URL's, passing `false` instead of `isFavorite(slug)`, calling `onAddComment` with another slug), then the code is restored and verified with `cmp`.

## 3. Files to change

- `src/components/ArtPieceDetailsPage.test.tsx` (new) – the four tests above.

No changes to application code, existing tests, test setup, config or CSS.

## 4. Order of work

1. Audit – re-check the mapping table above against the test files (all existing tests green).
2. `ArtPieceDetailsPage` – slug lookup, not found.
3. `ArtPieceDetailsPage` – favorite wiring, comment wiring.
4. All CLAUDE.md checks (coverage stays at 100% for app files).

## 5. Out of scope

- Rewriting or restructuring existing tests (e.g. moving `App` tests into component tests).
- Tests for `index.tsx` (only mounts the app) and `types.ts` (types only).
- End-to-end browser tests (Playwright/Cypress), snapshot tests, visual tests.
- Any application code change; anything noticed goes into the report instead.

## 6. Open questions

- **Scope:** the issue's tasks are already covered. I propose to add only the `ArtPieceDetailsPage` tests (the one component without its own test file) and to list the mapping in the PR. OK, or should this issue add nothing new and only document the mapping?

## Verification

- `npm run test:run`: all existing tests plus the four new ones pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` keeps every app file at 100%.
- Each new test seen failing once with a deliberate break, then passing with the restored code.
- No manual browser check needed: no application code changes.

## After approval

Branch `feature/13-testing-components` from an up-to-date `main`; save this plan as `docs/plans/13-testing-components.md` (Prettier-formatted); commit only that file as `docs: add plan for #13`. Next step: `/tdd-feature docs/plans/13-testing-components.md`.
