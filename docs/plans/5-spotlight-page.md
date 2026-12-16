# Plan: #5 Spotlight Page

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/5

## Context

Issue #4 added the gallery on `/art-pieces`: `App.tsx` fetches all art pieces once with `useSWR` and shows a loading message, an error message or `ArtPieceList`. The route `/` still matches nothing, so the homepage only shows the "Art Gallery" heading and React Router warns "No routes matched location "/"". Issue #5 makes `/` the homepage: one randomly chosen art piece with its image and its artist's name. It reuses the art pieces already fetched in `App.tsx` (passed as props) and the existing `.art-piece` / `.spotlight img` styles in `src/styles.css`.

## 1. Summary

Add a pure function `getRandomArtPiece(pieces, random = Math.random)` and a `SpotlightPage` component that picks one art piece **once** (lazy `useState` initializer) and shows its image and artist; route it on `/` in `App.tsx` with the same loading and error states as the gallery.

## 2. Acceptance criteria → tests

Tests use Vitest globals and query by role or visible text. Randomness is controlled by passing a fake `random` to `getRandomArtPiece`, or by `vi.spyOn(Math, "random")` in component tests (restored with `vi.restoreAllMocks()` in `afterEach`).

| #   | Criterion                                        | Test file                               | Test (`it(...)`)                                                                                                                                                                      |
| --- | ------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | One art piece is randomly selected               | `src/getRandomArtPiece.test.ts`         | `it("returns the art piece at the random position")` (random → 0 gives the first, 0.99 gives the last of three), `it("uses Math.random by default")` (spy returns 0.5 → middle piece) |
| 1   | …and only once (issue hint)                      | `src/components/SpotlightPage.test.tsx` | `it("keeps the same art piece when it re-renders")` (Math.random 0 on first render, 0.99 after; `rerender` → still the first piece)                                                   |
| 2   | The image of the selected art piece is displayed | `src/components/SpotlightPage.test.tsx` | `it("shows the image of the selected art piece")` (Math.random 0.99 → role `img` named "The Harvesters by Pieter Bruegel the Elder", `src` = its `imageSource`)                       |
| 3   | The artist's name is displayed                   | `src/components/SpotlightPage.test.tsx` | `it("shows the artist's name of the selected art piece")`                                                                                                                             |
| 4   | The spotlight is available on `/`                | `src/App.test.tsx`                      | `it("shows the spotlight on /")` (fetch stubbed with the two test art pieces, Math.random 0 → image "Wheat Field with Cypresses by Vincent van Gogh" appears)                         |

The existing tests in `src/App.test.tsx` stay unchanged; the new test reuses `renderApp` and `stubFetch`.

## 3. Files to change

- `src/getRandomArtPiece.ts` (new) – `getRandomArtPiece(pieces: ArtPiece[], random: () => number = Math.random): ArtPiece` → `pieces[Math.floor(random() * pieces.length)]`.
- `src/getRandomArtPiece.test.ts` (new) – criterion 1 (function).
- `src/components/SpotlightPage.tsx` (new) – props `{ pieces: ArtPiece[] }`; `const [spotlight] = useState(() => getRandomArtPiece(pieces))`; renders `<article className="art-piece spotlight">` with `<img src alt="{name} by {artist}">` and `<p>{artist}</p>`.
- `src/components/SpotlightPage.test.tsx` (new) – criteria 1 (picked once), 2, 3.
- `src/App.tsx` – add `<Route path="/" element={…<SpotlightPage pieces={artPieces} />…} />`. To avoid duplicating the loading/error branches for two routes, replace the `gallery` variable with a small local helper `renderWithArtPieces(page: (pieces: ArtPiece[]) => ReactNode)` that returns the error message, the loading message or `page(artPieces)`. Messages stay "Loading art pieces…" / "Could not load the art pieces." (the existing tests keep passing unchanged).
- `src/App.test.tsx` – add one test (criterion 4) and `vi.restoreAllMocks()` to the existing `afterEach`.

## 4. Order of work

1. Criterion 1 – `getRandomArtPiece` (position test, then default `Math.random`).
2. Criteria 2, 3 – `SpotlightPage` shows image and artist.
3. Criterion 1 – picked only once (`useState` initializer).
4. Criterion 4 – route `/` in `App.tsx`, then refactor the loading/error branches into `renderWithArtPieces` (all `App` tests stay green).
5. All CLAUDE.md checks; manual look with `npm run dev` at `/` (a random art piece, a different one after a reload most of the time) and `/art-pieces` still working.

## 5. Out of scope

- Navigation links between Spotlight and Gallery (#6), links to the details page (#7), favorite button on the spotlight (#8).
- "Show another spotlight" button (idea template).
- An empty art pieces list: the API always returns art pieces, so `SpotlightPage` is only rendered with a non-empty list.
- Styling changes: uses the existing `.art-piece` and `.spotlight img` styles.

## 6. Open questions

- The spotlight shows image and artist only (as the issue says), not the title. OK?

## Verification

- `npm run test:run`: new tests plus all existing tests pass; no "No routes matched" warning for `/` any more.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` covers the new files.
- Manual: `npm run dev` → `/` shows one art piece with image and artist; reloading usually shows a different one; `/art-pieces` still shows all.

## After approval

Branch `feature/5-spotlight-page` from an up-to-date `main`; save this plan as `docs/plans/5-spotlight-page.md` (Prettier-formatted); commit only that file as `docs: add plan for #5`. Next step: `/tdd-feature docs/plans/5-spotlight-page.md`.
