# Plan: #29 Favicon

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/29

## Context

The deployed app shows no icon in the browser tab. `public/favicon.ico` (from the initial commit) is served correctly by Vercel, but all 65,536 pixels of its 256×256 image are fully transparent, and `index.html` links no icon at all. This issue gives the Art Gallery a visible icon in tabs, bookmarks and on the iPhone home screen, designed with the `gallery-design` skill.

**Chosen design: "Painted room"** (picked by the user). The square is filled with the room ink `#1C1E21` (`--ink`, also `getRoomColor`'s fallback room). A light frame in `#F2F3F1` (`--room-ink`) hangs in the middle, with the accent `#A3243A` (`--accent`) as the painting inside. It mirrors the details page, where the artwork hangs in a dark room. Shapes are simple rectangles, so the icon stays readable at 16×16 px. The frame and painting are not rounded (skill rule: artworks are rectangles).

## 1. Summary

Add an SVG favicon in the "Painted room" design, PNG/ICO fallbacks rendered from it, and an Apple touch icon. Link them in `index.html` and replace the transparent `favicon.ico`. No new dependencies.

## 2. Acceptance criteria → tests

Tests read the files with Vite's `?raw` import (typed by `src/vite-env.d.ts`, no `@types/node` needed) and parse them with `DOMParser`, like a browser would.

| #   | Criterion                                                                   | Test file             | Test                                                                                                                                                                                                                                                    |
| --- | --------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | The icon follows the gallery-design skill (token colors, readable at 16×16) | `src/favicon.test.ts` | `paints the icon as a room with a light frame and an accent painting` (square `viewBox`, fills `#1C1E21`, `#F2F3F1`, `#A3243A`, no other colors)                                                                                                        |
| 2   | `index.html` declares the icon explicitly, with a fallback                  | `src/favicon.test.ts` | `links the SVG favicon with an ICO fallback` (`rel="icon"` + `type="image/svg+xml"` → `/favicon.svg`; `rel="icon"` + `sizes="32x32"` → `/favicon.ico`)                                                                                                  |
| 3   | iPhone home screen shows the icon                                           | `src/favicon.test.ts` | `links an Apple touch icon` (`rel="apple-touch-icon"` → `/apple-touch-icon.png`)                                                                                                                                                                        |
| 4   | The browser tab shows a visible icon on every page                          | manual                | Pixel check (as in the investigation): draw `/favicon.ico`, `/favicon.svg` and `/apple-touch-icon.png` onto a canvas and confirm they are opaque and use the three colors; look at the tab locally (`npm run dev`) and, after merge, on the Vercel site |

Readability at 16×16 and the token colors are also checked by eye at 16, 32 and 180 px.

## 3. Files to change

- `src/favicon.test.ts` (new) – the three tests above.
- `public/favicon.svg` (new) – the master icon: `viewBox="0 0 32 32"`, three `<rect>`s, about 300 bytes.
- `public/favicon.ico` (replaced) – 16, 32 and 48 px PNGs packed into one ICO (for browsers without SVG favicons).
- `public/apple-touch-icon.png` (new) – 180×180, opaque (iOS rounds the corners itself, so the room fills the whole square).
- `index.html` – three `<link>` tags in `<head>`.

**How the PNG/ICO files are made (no new dependency):** render `favicon.svg` onto a `<canvas>` in the browser pane at each size, export with `toDataURL("image/png")`, decode the base64 into files, and pack the ICO with a short Python `struct` script. The script is a one-off and is not committed.

## 4. Order of work

1 → 2 → 3 (each test red first, then the file/link that makes it green), then the ICO fallback, then the manual check (4) and all CLAUDE.md checks.

## 5. Out of scope

A web app manifest / installable PWA, a dark-mode variant, Android/maskable icons, and documenting the icon in the skill's `design-tokens.md` (can be a later note).

## 6. Open questions

None.

## Verification

- `npm run check`, `npm run lint`, `npm run test:run`, `npm run format:check`, `npm run build` all exit 0; `dist/` contains `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`.
- Each new test seen failing first for the right reason (missing file/link), then passing.
- Browser pane, local dev server: the pixel check passes for all three files, and the icon looks right at 16, 32 and 180 px.
- After merge: the same fetch-and-pixel check on https://art-gallery-claude-code.vercel.app.

## After approval

Branch `feature/29-favicon` from an up-to-date `main`; save this plan as `docs/plans/29-favicon.md` (Prettier-formatted); commit only that file as `docs: add plan for #29`. Next step: `/tdd-feature docs/plans/29-favicon.md`.
