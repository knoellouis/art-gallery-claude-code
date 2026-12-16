# Plan: #8 Mark Art Pieces as Favorites

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/8

## Context

Users can browse the gallery (#4), the spotlight (#5) and the details page (#7), but cannot mark art pieces they like. Issue #8 adds one reusable favorite button on all three pages; clicking it toggles the favorite status, and favorites are visually highlighted. The status is shared by all routes, so it lives in `App` (the component that renders `Routes`), stored separately from the fetched art pieces and linked by `slug` (`ArtPieceInfo`, as the issue hint suggests). `src/styles.css` already styles `.favorite-button` (absolute, top-right of a positioned parent) and `.favorite-button[aria-pressed="true"]` (pink), so the button is a toggle button with `aria-pressed`.

The reviewer of #7 noted that each gallery card is wrapped in a `<Link>`: a button inside the link would be invalid HTML and a click would also open the details page. So in the gallery the button goes **next to** the link inside the `<li>`, not inside it.

## 1. Summary

Add an `ArtPieceInfo` type, a `FavoriteButton` component (toggle button with a heart icon, `aria-pressed`), favorite state in `App` with `isFavorite(slug)` / `toggleFavorite(slug)`, and pass these to the gallery, spotlight and details pages, which each render a `FavoriteButton`.

## 2. Acceptance criteria → tests

Tests use Vitest globals, query by role (`button`, name "Favorite", `aria-pressed`) and `@testing-library/user-event` for clicks. New `App` tests reuse `renderApp` and `stubFetch`.

| #    | Criterion                                        | Test file                                 | Test (`it(...)`)                                                                                                                                                                       |
| ---- | ------------------------------------------------ | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task | Favorite button component                        | `src/components/FavoriteButton.test.tsx`  | `it("shows a favorite button that is not pressed for a non-favorite")`, `it("shows a pressed favorite button for a favorite")`, `it("calls onToggleFavorite when clicked")`            |
| 1    | Button on each entry in the list view            | `src/components/ArtPieceList.test.tsx`    | `it("shows a favorite button for each art piece")` (one per list item, outside the link)                                                                                               |
| 2    | Button on the details view                       | `src/components/ArtPieceDetails.test.tsx` | `it("shows a favorite button")`                                                                                                                                                        |
| 3    | Button on the spotlight view                     | `src/components/SpotlightPage.test.tsx`   | `it("shows a favorite button for the spotlight piece")`                                                                                                                                |
| 4    | Clicking on a non-favorite saves it and shows it | `src/App.test.tsx`                        | `it("marks an art piece as favorite after clicking its favorite button")` (gallery, The Harvesters → `aria-pressed="true"`, the other stays `false`, still on the gallery)             |
| 5    | Clicking on a favorite removes it and shows it   | `src/App.test.tsx`                        | `it("removes an art piece from the favorites after clicking its favorite button again")`                                                                                               |
| 6    | Favorites are visually highlighted               | `src/App.test.tsx`                        | `it("keeps the favorite status on the details page")` (mark in gallery → open details → button pressed there too; proves the state is shared in `App`) + `FavoriteButton` pressed test |

"Visual" parts (pink color via the existing `aria-pressed` CSS, filled heart when favorite) cannot be checked by jsdom; the tests check `aria-pressed`, which the CSS relies on, and the manual check below confirms the look.

## 3. Files to change

- `src/types.ts` – add `ArtPieceInfo = { slug: string; isFavorite: boolean }`.
- `src/components/FavoriteButton.tsx` (new) – props `{ isFavorite: boolean; onToggleFavorite: () => void }`; `<button type="button" className="favorite-button" aria-label="Favorite" aria-pressed={isFavorite} onClick={onToggleFavorite}>` with an inline Lucide heart SVG (`aria-hidden`, `fill` = `currentColor` when favorite, else `none`). No new dependency.
- `src/components/FavoriteButton.test.tsx` (new) – the task tests.
- `src/App.tsx` – `useState<ArtPieceInfo[]>([])`; `isFavorite(slug)` and `toggleFavorite(slug)` (add the info if missing, else flip `isFavorite`); pass both to the three pages. The fetched art pieces stay unchanged.
- `src/components/ArtPieceList.tsx` – new props `isFavorite`, `onToggleFavorite(slug)`; render `<FavoriteButton>` in each `<li>` **after** the `<Link>`.
- `src/components/SpotlightPage.tsx` – same props; `<FavoriteButton>` inside the spotlight `<article>` (already `position: relative`).
- `src/components/ArtPieceDetailsPage.tsx` – pass the props through; `src/components/ArtPieceDetails.tsx` – props `isFavorite`, `onToggleFavorite`; `<FavoriteButton>` inside the details `<article>`.
- `src/styles.css` – `.art-list li { position: relative; }` and `.details { position: relative; }`, so the absolutely positioned button sits on the image's top-right corner.
- **Existing test files – render setup only, no assertion or test name changes** (the three components get two new required props): add `isFavorite={() => false}` / `onToggleFavorite={() => {}}` (or `isFavorite={false}`, `onToggleFavorite={() => {}}` for `ArtPieceDetails`) to the existing render calls in `ArtPieceList.test.tsx`, `SpotlightPage.test.tsx` (incl. `rerender`) and `ArtPieceDetails.test.tsx` (`renderDetails`). Plus the new tests named above.

## 4. Order of work

1. Task – `ArtPieceInfo` type and `FavoriteButton` (not pressed, pressed, click).
2. Criterion 1 – button in each gallery entry (update `ArtPieceList` render setup first).
3. Criterion 3 – button on the spotlight (update `SpotlightPage` render setup first).
4. Criterion 2 – button on the details page (update `renderDetails` first).
5. Criteria 4, 5 – favorite state in `App`, toggling in the gallery.
6. Criterion 6 – status shared across pages (gallery → details).
7. CSS rules; all CLAUDE.md checks; manual look with `npm run dev`: heart top-right on gallery cards, spotlight and details; click turns it pink and filled, again turns it back; clicking the heart in the gallery does not open the details page; status survives switching pages (not a reload).

## 5. Out of scope

- Favorites page and navigation link (#9).
- Keeping favorites after a reload (localStorage, #12).
- Linking the spotlight to its details page; scroll restoration (noted earlier).
- `lucide-react` or any other new dependency.

## 6. Open questions

- **Button label:** every favorite button has the same accessible name "Favorite" with `aria-pressed` for the state (the WAI-ARIA toggle-button pattern: the label stays the same, the pressed state changes). In the gallery each button sits in its art piece's list item. OK, or should the name include the title (e.g. "Favorite The Harvesters")?
- **Changing existing test files:** only the render calls get the two new props; no assertion or test name changes. Approving the plan approves exactly these changes.

## Verification

- `npm run test:run`: new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` covers `FavoriteButton.tsx` and the changed components fully.
- Manual (`npm run dev`): as in step 7 above; no console warnings.

## After approval

Branch `feature/8-mark-art-pieces-as-favorites` from an up-to-date `main`; save this plan as `docs/plans/8-mark-art-pieces-as-favorites.md` (Prettier-formatted); commit only that file as `docs: add plan for #8`. Next step: `/tdd-feature docs/plans/8-mark-art-pieces-as-favorites.md`.
