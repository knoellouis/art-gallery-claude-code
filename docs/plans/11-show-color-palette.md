# Plan: #11 Show Color Palette

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/11

## Context

The details page (#7, with favorites #8 and comments #10) shows facts about an art piece, but not its colors. The API already sends them: every art piece has `colors: string[]` with hex values (README example: `["#37412E", "#8D7332", ...]`), which the `ArtPiece` type in `src/types.ts` does not include yet. Issue #11 adds a color palette on the details page that shows every color visually. `src/styles.css` already styles `.palette` (a row) and `.palette li` (2.5rem circles with a thin border), so each color becomes a list item with that background color.

## 1. Summary

Add `colors: string[]` to `ArtPiece`, a `ColorPalette` component (section "Color palette" with a `<ul className="palette">`, one `<li>` per color with `style={{ backgroundColor: color }}` and the hex value as its accessible name and tooltip), and render it on the details page with `piece.colors`.

## 2. Acceptance criteria → tests

Tests use Vitest globals and query by role / name. The section is a `<section aria-labelledby>` with `<h3>Color palette</h3>` (role `region`, name "Color palette"); each `<li>` has `aria-label` and `title` = the hex value, so it is a `listitem` named e.g. "#37412E".

| #   | Criterion                                                        | Test file                                 | Test (`it(...)`)                                                                                                      |
| --- | ---------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | The details page displays a list of all colors used in the image | `src/components/ColorPalette.test.tsx`    | `it("shows one list item per color")` (5 colors → 5 items in the "Color palette" region, each named by its hex value) |
| 1   | (details page)                                                   | `src/components/ArtPieceDetails.test.tsx` | `it("shows the color palette of the art piece")`                                                                      |
| 1   | (from the API data)                                              | `src/App.test.tsx`                        | `it("shows the color palette on the details page")` (`/art-pieces/the-harvesters` → its colors from the fetched data) |
| 2   | Colors are displayed visually (e.g. circles)                     | `src/components/ColorPalette.test.tsx`    | `it("shows each color as its background color")` (`toHaveStyle({ backgroundColor })` for each item)                   |

The round shape comes from the existing `.palette li` CSS, which jsdom does not apply; the manual check below confirms the circles and colors. The `ArtPieceDetails` and `App` tests may pass as soon as written once the component exists and the details page renders it; I will break the wiring for one run (e.g. pass `[]` instead of `piece.colors`) to prove they can fail.

## 3. Files to change

- `src/types.ts` – add `colors: string[]` to `ArtPiece`.
- `src/components/ColorPalette.tsx` (new) – props `{ colors: string[] }`; `<section aria-labelledby="palette-heading"><h3 id="palette-heading">Color palette</h3><ul className="palette">{colors.map((color) => <li key={color} aria-label={color} title={color} style={{ backgroundColor: color }} />)}</ul></section>`.
- `src/components/ColorPalette.test.tsx` (new) – criteria 1 and 2.
- `src/components/ArtPieceDetails.tsx` – render `<ColorPalette colors={piece.colors} />` after the facts (`<dl>`), before the comments.
- `src/components/ArtPieceDetails.test.tsx`, `src/App.test.tsx` – the new tests above.
- **Existing test files – test data only, no assertion or test name changes** (because `ArtPiece` gets a required field, otherwise `npm run check` fails): add `colors` to the test art pieces in `src/App.test.tsx`, `src/fetcher.test.ts`, `src/getRandomArtPiece.test.ts`, `src/components/ArtPieceDetails.test.tsx`, `src/components/ArtPieceList.test.tsx`, `src/components/SpotlightPage.test.tsx` (same kind of change as `year`/`genre` in #7).

No CSS change: `.palette` and `.palette li` already exist.

## 4. Order of work

1. Type – add `colors` to `ArtPiece` and to all test data (`npm run check` and all tests green, no assertion changed).
2. Criteria 1, 2 – `ColorPalette` (list items, then background colors).
3. Criterion 1 on the details page – `ArtPieceDetails` renders it; then the `App` test with the fetched colors (with the deliberate-failure check).
4. All CLAUDE.md checks; manual look with `npm run dev`: on a few details pages a row of round color swatches under the facts, matching the image's colors; hovering shows the hex value; favorites and comments still work.

## 5. Out of scope

- Showing the palette in the gallery, spotlight or favorites.
- Copying a color on click, showing hex values as visible text, sorting colors.
- Using `dimensions` from the API (idea "reserve image space").
- Styling changes (the existing `.palette` styles are used).

## 6. Open questions

- **Labels:** the section heading is "Color palette" (an `<h3>`, like "Comments"), and each swatch is named by its hex value (`aria-label` + `title` tooltip), with no visible text. OK?
- **Changing existing test files:** only the test data gets `colors`; no assertion or test name changes. Approving the plan approves exactly these changes.

## Verification

- `npm run test:run`: new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` keeps every app file at 100%.
- Manual (`npm run dev`): as in step 4 above; no console warnings.

## After approval

Branch `feature/11-show-color-palette` from an up-to-date `main`; save this plan as `docs/plans/11-show-color-palette.md` (Prettier-formatted); commit only that file as `docs: add plan for #11`. Next step: `/tdd-feature docs/plans/11-show-color-palette.md`.
