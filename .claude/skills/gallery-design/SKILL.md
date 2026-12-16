---
name: gallery-design
description: Design system and UX rules for the Art Gallery app ("the art sets the room"). Use whenever you create or change UI in this project – components, markup, CSS, copy, empty/loading/error states – or review a branch for design and accessibility.
---

# Gallery design: the art sets the room

This app is an online gallery. People come to **look at art**, save the pieces they love and leave a note. Every design decision serves that job. The interface is the wall, the label and the guard rail. It is never the exhibit.

Read `references/design-tokens.md` before writing CSS. It holds the colors, type, spacing and component specs. Read `references/research.md` when you need the reasoning or a source for a rule.

## Concept

- **Gallery pages are a quiet plaster wall.** The wall is cool grey (`--wall`) with near-black ink. There are no cards, gradients or drop-shadow kits. Artworks hang directly on the wall.
- **The details page is a room painted for one artwork.** Its backdrop is the darkest color of the artwork's own `colors` palette from the API, darkened if needed for contrast (`getRoomColor`). This is the one bold move. Spend no boldness anywhere else.
- **Works hang on a common centerline**, the way museums hang them. In lists, each image sits centered in a frame box of fixed height and keeps its natural aspect ratio. Never crop artwork (`object-fit: cover` is forbidden on art). The frame box also reserves the space, so nothing jumps while images load.
- **Labels read like wall labels.** The title is set in Spectral (serif). Artist, year and UI text are set in Schibsted Grotesk. The text is left-aligned and sentence case. There are no all-caps eyebrows, no middle-dot meta strings and no arrows appended to links.
- **Artworks are rectangles.** They get no border radius. Only controls (the heart button, inputs, swatches) may be rounded.

## Non-negotiable UX rules

1. **Never cover the art.** Controls (such as the favorite heart) sit in the label row, not over the image.
2. **Visibility of system status.** Loading uses `role="status"`. Errors use `role="alert"` and say what happened and what to do. Lists show their count (for example "12 artworks"). The current nav item is marked with `aria-current="page"` and a visible indicator that does not rely on color alone.
3. **Empty states invite action.** An empty Favorites page explains how to add favorites and links to the Gallery.
4. **Dead ends get an exit.** "Page not found" and "Art piece not found" each offer a link back to the gallery.
5. **Navigation:** a bottom tab bar on small screens (thumb reach, 3 destinations) and a top bar from `48rem` up. It is rendered once and is the same on every page. Content must not hide behind the fixed bar, and focused elements must never be fully hidden by it (WCAG 2.4.11).
6. **Targets** are at least 44×44 px for primary controls and never under 24×24 px (WCAG 2.5.8).
7. **Focus** is always visible: a 3px outline with a 3px offset in `--focus` (the light variant inside the dark room). Never use `outline: none` without a replacement.
8. **Contrast:** text ≥ 4.5:1 and UI boundaries/icons ≥ 3:1. Check new color pairs with `node .claude/skills/gallery-design/scripts/contrast.mjs <fg> <bg>`.
9. **Motion:** transitions only respond to a user action (for example the heart filling) and stay ≤ 200ms. Everything sits inside `@media (prefers-reduced-motion: no-preference)`. Nothing animates on load.
10. **Images:** meaningful `alt` text (`"<title> by <artist>"`), `width`/`height` from `dimensions` when known, `loading="lazy"` in lists, and eager loading for the Spotlight image.
11. **Headings form an outline:** `h1` site name → `h2` page or artwork title → `h3` items and sections.

## Copy

Plain, short and specific. Use the user's words: "artwork", "favorites", "comment". Buttons say what they do ("Add comment"). Errors don't apologize. Never change visible text or accessible names that existing tests rely on (see below) without asking.

## Working in this codebase

- Styles live in `src/styles.css`. Define tokens as custom properties on `:root` first and use only tokens after that. Keep selectors flat (one class, low specificity) and don't style by element inside components except for `img`.
- Component behavior changes follow the project TDD rules in `CLAUDE.md` and `/tdd-feature`. Pure CSS changes need no test, but they do need a visual check in the browser at 375px and 1280px wide.
- **Contracts that existing tests depend on – keep them:** the accessible names "Art Gallery" (heading), "Spotlight" / "Gallery" / "Favorites" (nav links, no `<ul>` in the nav), "Favorite" (button with `aria-pressed`), "Back to the gallery", "Comment", "Add comment", regions "Color palette" and "Comments", the texts "Loading art pieces…", "Could not load the art pieces.", "Page not found", "Art piece not found", and the rule that the Spotlight page and the error state contain no list.

## Design review checklist

Before calling UI work done, check every item and report any that fail:

- [ ] Uses only tokens from `design-tokens.md`, with no new ad-hoc colors or font sizes
- [ ] No artwork is cropped, covered or rounded
- [ ] Keyboard only: every control can be reached in a logical order, and focus is visible and never hidden by the nav
- [ ] 375px and 1280px wide: nothing overflows, and the nav does not cover content
- [ ] Loading, error, empty and not-found states are designed and give a next step
- [ ] Contrast checked for any new pair
- [ ] `prefers-reduced-motion: reduce` turns all transitions off
- [ ] All `CLAUDE.md` checks pass
