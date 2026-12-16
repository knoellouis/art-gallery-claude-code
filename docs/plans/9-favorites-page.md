# Plan: #9 Favorites Page

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/9

## Context

Since #8 users can mark art pieces as favorites (state `ArtPieceInfo[]` in `src/App.tsx`, `isFavorite(slug)` / `toggleFavorite(slug)`), but there is no place to see all favorites together. Issue #9 adds a "Favorites" link in the navigation and a Favorites page on `/favorites` that lists only the favorite art pieces with image, title, artist and an active favorite button. The task asks to reuse an existing component: `ArtPieceList` (`src/components/ArtPieceList.tsx`) already renders exactly this (image, title, artist, `FavoriteButton`, link to details), so the page is `ArtPieceList` with the art pieces filtered by the existing `isFavorite` function (the issue's hint).

## 1. Summary

Add a `NavLink` "Favorites" → `/favorites` to `Navigation`, and a route `/favorites` in `App` that renders `ArtPieceList` with `pieces.filter((piece) => isFavorite(piece.slug))`.

## 2. Acceptance criteria → tests

Tests use Vitest globals, query by role or visible text and `@testing-library/user-event`. New `App` tests reuse `renderApp`, `stubFetch` and `findFavoriteButtonInGallery`, plus a small new helper `markAsFavoriteAndOpenFavorites(user, title)` (start on `/art-pieces`, click the piece's favorite button, click the "Favorites" link).

| #   | Criterion                                                     | Test file                            | Test (`it(...)`)                                                                                                                                                          |
| --- | ------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A "Favorites" link is displayed                               | `src/components/Navigation.test.tsx` | `it("shows a Favorites link to /favorites")` and `it("highlights only the Favorites link on /favorites")` (keeps the #6 highlighting rule for the new link)               |
| 2   | Clicking "Favorites" shows the Favorites page on `/favorites` | `src/App.test.tsx`                   | `it("shows the Favorites page on /favorites")` (direct URL: a list, no "Page not found") and `it("shows the Favorites page after clicking Favorites")` (from the gallery) |
| 3   | All favorite art pieces are displayed in a list               | `src/App.test.tsx`                   | `it("shows only the favorite art pieces on the Favorites page")` (mark The Harvesters → list with exactly one item, no Wheat Field with Cypresses)                        |
| 4   | Image, title and artist of each are displayed                 | `src/App.test.tsx`                   | `it("shows the image, title and artist of each favorite")`                                                                                                                |
| 5   | Each has an active favorite button                            | `src/App.test.tsx`                   | `it("shows an active favorite button for each favorite")` (`aria-pressed="true"`)                                                                                         |

Criteria 4 and 5 will likely pass as soon as they are written, because `ArtPieceList` already renders these parts (that is the reuse the task asks for). As in #7/#8, I will break the code on purpose for one run (e.g. pass `() => false` as `isFavorite` to the favorites list) to prove each such test can fail.

## 3. Files to change

- `src/components/Navigation.tsx` – add `<NavLink to="/favorites">Favorites</NavLink>` after "Gallery".
- `src/components/Navigation.test.tsx` – the two new tests (existing tests unchanged).
- `src/App.tsx` – add `<Route path="/favorites" element={renderWithArtPieces((pieces) => <ArtPieceList pieces={pieces.filter((piece) => isFavorite(piece.slug))} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />)} />`. Same loading/error handling as the other pages.
- `src/App.test.tsx` – the new tests and helper (existing tests unchanged).

No existing test needs to change: the existing navigation tests only look at the Spotlight and Gallery links, and the "navigation once on every page" test counts `navigation` landmarks, not links.

## 4. Order of work

1. Criterion 1 – "Favorites" link (and its highlighting).
2. Criterion 2 – `/favorites` route (direct URL, then click from the gallery).
3. Criterion 3 – only favorites in the list.
4. Criteria 4, 5 – image/title/artist and active button (with the deliberate-failure check).
5. All CLAUDE.md checks; manual look with `npm run dev`: three links in the bottom bar, "Favorites" highlighted on `/favorites`; mark two pieces in the gallery → both on the Favorites page with pink hearts; clicking a heart there removes the piece from the list; clicking a card opens its details.

## 5. Out of scope

- A message for an empty Favorites page (e.g. "No favorites yet") – not in the criteria; see open questions.
- Keeping favorites after a reload (#12).
- Styling changes (the existing nav and list styles are reused).
- The reviewer's nice-to-haves from #8 (accessible names, Lucide copyright line).

## 6. Open questions

- **Empty Favorites page:** with no favorites the page shows only the heading and an empty list. The criteria don't ask for a message, so the plan adds none. Should it show "No favorites yet" instead (one extra test and a few lines)?
- **Unfavoriting on the Favorites page:** clicking a pressed heart there removes the piece from the list right away (it is no longer a favorite). That follows from the criteria; I will check it manually but not add a test for it. OK?

## Verification

- `npm run test:run`: new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` keeps every app file at 100%.
- Manual (`npm run dev`): as in step 5 above; no console warnings.

## After approval

Branch `feature/9-favorites-page` from an up-to-date `main`; save this plan as `docs/plans/9-favorites-page.md` (Prettier-formatted); commit only that file as `docs: add plan for #9`. Next step: `/tdd-feature docs/plans/9-favorites-page.md`.
