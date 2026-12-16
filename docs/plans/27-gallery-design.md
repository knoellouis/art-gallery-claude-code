# Plan: #27 Gallery design – "the art sets the room"

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/27

## Context

All 13 stories are merged. The app works, but it still uses the starter styles: a cream background, a dark bottom bar, cropped thumbnails and a heart button laid over the artwork. This issue applies the new `gallery-design` skill (`.claude/skills/gallery-design/`) to the whole app and fixes the UX gaps that the skill's rules point out.

## 1. Summary

Restyle the app with the gallery-design tokens: a plaster wall, Spectral + Schibsted Grotesk, artworks hung uncropped on a common centerline, and a details page whose backdrop is the artwork's own darkest color. Add the missing UX states: page titles and counts, a Spotlight title and details link, a Favorites empty state, links out of not-found pages, accessible loading and error messages, and reserved image space.

## 2. Acceptance criteria → tests

| #   | Criterion                                                                          | Test file                                                                                                                                                        | Test                                                                                                                                   |
| --- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | The room color is the darkest palette color, darkened until light text reaches 7:1 | `src/getRoomColor.test.ts`                                                                                                                                       | `returns the darkest color of the palette`, `darkens a light palette until text reaches 7:1`, `falls back to ink for an empty palette` |
| 2   | The details page paints the artwork's room                                         | `src/components/ArtPieceDetails.test.tsx`                                                                                                                        | `paints the room in the artwork's darkest color`                                                                                       |
| 3   | Site name and navigation share one header landmark                                 | `src/App.test.tsx`                                                                                                                                               | `shows the site name and the navigation in the header`                                                                                 |
| 4   | The Gallery shows a page title and the number of artworks                          | `src/components/CollectionPage.test.tsx`                                                                                                                         | `shows the title and the number of artworks`                                                                                           |
| 5   | Favorites with no favorites explains how to add one and links to the gallery       | `src/components/CollectionPage.test.tsx`                                                                                                                         | `shows the empty state when there are no art pieces`                                                                                   |
| 6   | The Spotlight shows the title as a heading and links to the details page           | `src/components/SpotlightPage.test.tsx`                                                                                                                          | `shows the title of the spotlight piece`, `links to the details page of the spotlight piece`                                           |
| 7   | Loading is announced as a status, and an error as an alert with a hint             | `src/App.test.tsx`                                                                                                                                               | `announces loading as a status`, `announces a loading error as an alert with a hint`                                                   |
| 8   | Not-found pages offer a way back                                                   | `src/App.test.tsx` › `links to the gallery from Page not found`; `src/components/ArtPieceDetailsPage.test.tsx` › `links back to the gallery for an unknown slug` |
| 9   | Images reserve space (width/height from `dimensions`) and lazy-load in lists       | `src/components/ArtPiecePreview.test.tsx`                                                                                                                        | `sets width and height from the dimensions`, `loads the image lazily`                                                                  |
| –   | Visual design (tokens, layout, focus, motion, 375px and 1280px)                    | manual                                                                                                                                                           | Checked in the browser against the skill's review checklist                                                                            |

## Change to existing tests (needs approval)

`SpotlightPage.test.tsx` renders the page without a router. Criterion 6 adds a `Link`, so the existing `render(...)` calls get wrapped in `<MemoryRouter>`. **Only the wrapper changes**: no assertion, query or test name changes.

## Added after the design review

The review against the skill's checklist found two gaps, fixed on this branch with the user's approval:

- Not-found pages also explain what happened, as the tokens doc asks for states: `src/App.test.tsx` › `explains on Page not found that the address leads nowhere`; `src/components/ArtPieceDetailsPage.test.tsx` › `explains that an unknown art piece is not in the collection`.
- **Change to existing tests (approved by the user):** with the new Page-not-found test, `sonarjs/parameterized-tests` flagged three tests of the same shape in `src/App.test.tsx`. `shows a loading message while the art pieces load`, `shows Page not found on an unknown URL` and the new test are now one `it.each`, with the same names, paths and expected texts. No assertion was dropped.
- Four color values in `src/styles.css` that were not tokens became `--hover-tint`, `--divider` and `--hung-room`, documented in `references/design-tokens.md`. CSS only, checked in the browser.

## Added after the code review

- Sonar rule S6959 (bug): `getRoomColor` now gives `reduce()` an initial value. Behaviour is unchanged; the existing `getRoomColor` tests cover it.
- Page titles are tested where the app wires them, not only in `CollectionPage`: `src/App.test.tsx` › `titles the Gallery page and counts its artworks`, `titles the Favorites page and counts the favorites`.
- "Page not found" and "Art piece not found" are now `h2` headings (skill rule 11): `src/App.test.tsx` › `makes Page not found the page heading`; `src/components/ArtPieceDetailsPage.test.tsx` › `makes Art piece not found the page heading`.
- **Known trade-off – Google Fonts:** `index.html` loads Spectral and Schibsted Grotesk from fonts.googleapis.com / fonts.gstatic.com, so every visitor's IP address reaches Google, and the stylesheet cannot be pinned with SRI. A German court (LG München I, 20.01.2022, 3 O 17493/20) held this breaches the GDPR without consent. Acceptable for this bootcamp project; before a real launch, self-host the two families (woff2 in `public/` with `@font-face`).

## 3. Files to change

- `.claude/skills/gallery-design/**` (new) – the skill, tokens, research and contrast script.
- `src/getRoomColor.ts` (+ test, new) – computes the room color.
- `src/types.ts` – optional `dimensions?: { width: number; height: number }` (the API sends it; optional so existing fixtures stay valid).
- `src/components/CollectionPage.tsx` (+ test, new) – page title, count, list and an optional empty state. Used by Gallery and Favorites.
- `src/components/ArtPiecePreview.tsx`, `ArtPieceList.tsx` – h3 titles, frame box, lazy images, width/height.
- `src/components/SpotlightPage.tsx` – title heading, year, "View details" link, eager image.
- `src/components/ArtPieceDetails.tsx` – room band, label layout, heart next to the title.
- `src/components/ArtPieceDetailsPage.tsx` – link back from "Art piece not found".
- `src/components/ColorPalette.tsx` – visible hex values.
- `src/App.tsx` – `<header>` with h1 + Navigation, CollectionPage routes, status/alert states, not-found link.
- `index.html` – Google Fonts (preconnect, `display=swap`).
- `src/styles.css` – rewritten on tokens.
- `CLAUDE.md` – one line pointing to the gallery-design skill.

## 4. Order of work

1 → 2 → 9 → 6 → 4 → 5 → 3 → 7 → 8, then styles and fonts, then all checks and a visual review at 375px and 1280px.

## 5. Out of scope

"Show another" on Spotlight, previous/next artwork, search/filter/sort, dark mode, retry after a failed fetch, deleting or editing comments.

## 6. Open questions

- An empty `<ul>` stays on the empty Favorites page, because the existing test `shows the Favorites page on /favorites` expects a list there. It is harmless, but unusual for a screen reader.
