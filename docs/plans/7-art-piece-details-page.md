# Plan: #7 Art Piece Details Page

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/7

## Context

The gallery on `/art-pieces` (#4) lists all art pieces with image, title and artist, but nothing is clickable and there is no way to see more about one piece. Issue #7 adds a details page on `/art-pieces/:slug` with image, title, artist, year and genre, a back link to the list, an "Art piece not found" message for unknown slugs, and makes each art piece in the gallery link to its details page. The data comes from the art pieces already fetched once in `src/App.tsx` (passed as props, same `renderWithArtPieces` loading/error handling). `src/styles.css` already has `.details img`. Later issues (#8 favorites, #10 comments, #11 color palette) will add to this page.

## 1. Summary

Add `year` and `genre` to the `ArtPiece` type, an `ArtPieceDetails` component (image, title, artist, year, genre, back link), a route `/art-pieces/:slug` with an `ArtPieceDetailsPage` that reads the `slug` with `useParams` and shows the details or "Art piece not found", and wrap each gallery item in a link to its details page.

## 2. Acceptance criteria → tests

Tests use Vitest globals, query by role or visible text, `MemoryRouter` where links are rendered, and `@testing-library/user-event` for clicks. New `App` tests reuse `renderApp` and `stubFetch`.

| #   | Criterion                                                      | Test file                                 | Test (`it(...)`)                                                                                                                                  |
| --- | -------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Clicking an art piece in the list navigates to the detail page | `src/components/ArtPieceList.test.tsx`    | `it("links each art piece to its details page")` (`href="/art-pieces/<slug>"`)                                                                    |
| 1   | (integration)                                                  | `src/App.test.tsx`                        | `it("shows the details page after clicking an art piece in the gallery")` (click → year "1565" of The Harvesters appears)                         |
| 2   | Details on `/art-pieces/:slug`                                 | `src/App.test.tsx`                        | `it("shows the details of the art piece on /art-pieces/:slug")` (`/art-pieces/the-harvesters` → heading "The Harvesters", genre shown)            |
| 3   | Image displayed                                                | `src/components/ArtPieceDetails.test.tsx` | `it("shows the image")` (role `img`, name "The Harvesters by Pieter Bruegel the Elder", `src`)                                                    |
| 4   | Title displayed                                                | `src/components/ArtPieceDetails.test.tsx` | `it("shows the title as a heading")`                                                                                                              |
| 5   | Artist displayed                                               | `src/components/ArtPieceDetails.test.tsx` | `it("shows the artist")`                                                                                                                          |
| 6   | Year displayed                                                 | `src/components/ArtPieceDetails.test.tsx` | `it("shows the year")`                                                                                                                            |
| 7   | Genre displayed                                                | `src/components/ArtPieceDetails.test.tsx` | `it("shows the genre")`                                                                                                                           |
| 8   | A back button is displayed                                     | `src/components/ArtPieceDetails.test.tsx` | `it("shows a back link to the gallery")` (role `link`, name "Back to the gallery", `href="/art-pieces"`)                                          |
| 9   | Clicking back navigates to the list                            | `src/App.test.tsx`                        | `it("shows the gallery after clicking back on the details page")` (start on `/art-pieces/the-harvesters`, click back → list with both art pieces) |
| 10  | Unknown slug shows "Art piece not found"                       | `src/App.test.tsx`                        | `it("shows Art piece not found for an unknown slug")` (`/art-pieces/does-not-exist`, no crash)                                                    |

## 3. Files to change

- `src/types.ts` – add `year: string` and `genre: string` to `ArtPiece` (the API sends the year as a string, e.g. `"1889"`).
- `src/components/ArtPieceDetails.tsx` (new) – props `{ piece: ArtPiece }`; `<article className="details">` with `<img alt="{name} by {artist}">`, `<h2>{name}</h2>`, a `<dl>` with Artist / Year / Genre (`<dt>` label, `<dd>` value), and `<Link to="/art-pieces">Back to the gallery</Link>`.
- `src/components/ArtPieceDetails.test.tsx` (new) – criteria 3–8 (inside `MemoryRouter`).
- `src/components/ArtPieceDetailsPage.tsx` (new) – props `{ pieces: ArtPiece[] }`; `const { slug } = useParams()`; finds the piece by `slug`; renders `<ArtPieceDetails piece={…} />` or `<p>Art piece not found</p>`. Covered by the `App` tests (criteria 2, 10).
- `src/components/ArtPieceList.tsx` – wrap each `ArtPiecePreview` in `<Link to={`/art-pieces/${piece.slug}`}>` (inside the `<li>`), so clicking image, title or artist opens the details. `ArtPiecePreview` stays unchanged.
- `src/App.tsx` – add `<Route path="/art-pieces/:slug" element={renderWithArtPieces((pieces) => <ArtPieceDetailsPage pieces={pieces} />)} />`.
- `src/styles.css` – one rule `.art-list a { color: inherit; text-decoration: none; }`, so the now-linked previews keep their current look (no blue underlined titles).
- **Existing test files – test data and render setup only, no assertion changes** (needed because `ArtPiece` gets two required fields and `ArtPieceList` now renders links):
  - add `year` and `genre` to the test art pieces in `src/App.test.tsx`, `src/fetcher.test.ts`, `src/getRandomArtPiece.test.ts`, `src/components/ArtPieceList.test.tsx`, `src/components/SpotlightPage.test.tsx` (otherwise `npm run check` fails);
  - `src/components/ArtPieceList.test.tsx`: render inside `<MemoryRouter>` (links need a router); add the new criterion 1 test.
  - `src/App.test.tsx`: add the four new tests.

## 4. Order of work

1. Type – add `year` / `genre` to `ArtPiece` and to all test data (`npm run check` and all tests green, no assertion changed).
2. Criteria 4, 3, 5, 6, 7, 8 – `ArtPieceDetails` (title, image, artist, year, genre, back link).
3. Criteria 2, 10 – route `/art-pieces/:slug` with `ArtPieceDetailsPage` (found, then not found).
4. Criterion 1 – links in `ArtPieceList` (unit, after moving its test into `MemoryRouter`), then the gallery click test in `App`; CSS rule for the links.
5. Criterion 9 – click back to the gallery.
6. All CLAUDE.md checks; manual look with `npm run dev`: click an art piece in the gallery → details with image, title, artist, year, genre; "Back to the gallery" returns to the list; `/art-pieces/foo` shows "Art piece not found"; gallery cards still look as before.

## 5. Out of scope

- Favorite button (#8), comments (#10), color palette (#11) on the details page.
- Linking the spotlight to its details page (not asked).
- Previous/next navigation, copy link (idea templates).
- More styling than the one `.art-list a` rule.

## 6. Open questions

- **Back "button" as a link:** the issue says "back button". The plan uses a link labeled "Back to the gallery" (role `link`), because it navigates to another page; that is the accessible choice and still looks and acts like a back control. It always goes to `/art-pieces` (the list view), not "browser back". OK?
- **Changing existing test files:** only test data (`year`, `genre`) and the `MemoryRouter` wrapper in `ArtPieceList.test.tsx` change; no assertion or test name changes. Approving the plan approves exactly these changes.

## Verification

- `npm run test:run`: new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` covers the new components fully.
- Manual (`npm run dev`): gallery → click → details → back works; unknown slug message; no console warnings.

## After approval

Branch `feature/7-art-piece-details-page` from an up-to-date `main`; save this plan as `docs/plans/7-art-piece-details-page.md` (Prettier-formatted); commit only that file as `docs: add plan for #7`. Next step: `/tdd-feature docs/plans/7-art-piece-details-page.md`.
