# Design tokens and component specs

## Color

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--wall` | `#E6E7E4` | page background (cool plaster) | – |
| `--wall-raised` | `#F2F3F1` | inputs, comment surface | – |
| `--ink` | `#1C1E21` | text, icons | 13.5:1 on wall |
| `--ink-muted` | `#50555B` | artist, dates, secondary text | 6.1:1 on wall |
| `--line` | `#767B80` | input borders, meaningful dividers | 3.4:1 on wall |
| `--divider` | `#1C1E2126` (ink at 15%) | quiet dividers between comments (decorative) | – |
| `--hover-tint` | `#1C1E2112` (ink at 7%) | hover background of round controls (heart) | – |
| `--accent` | `#A3243A` | favorite heart (pressed), active nav bar | 5.9:1 on wall |
| `--room` | computed | details backdrop: `getRoomColor(piece.colors)` | text on it ≥ 7:1 |
| `--room-ink` | `#F2F3F1` | text and focus ring inside the room | – |
| `--focus` | `#1C1E21` (light) / `#F2F3F1` (in room) | focus outline | ≥ 3:1 |

`getRoomColor` picks the color with the lowest relative luminance and darkens it toward black until `--room-ink` reaches 7:1 on it, so the room always stays legible.

## Type

- **Spectral** (serif, Google Fonts, 400/500 and 400 italic): artwork titles and the site name. The italic is used only for artwork titles in running text.
- **Schibsted Grotesk** (sans, Google Fonts, 400/500/700): everything else.
- Load both with `<link rel="preconnect">` and `display=swap` in `index.html`. Fallbacks: `Georgia, serif` and `system-ui, sans-serif`.
- Scale (ratio about 1.25, base 1rem = 16px): `--step--1` 0.8rem, `--step-0` 1rem, `--step-1` 1.25rem, `--step-2` 1.563rem, `--step-3` 1.953rem, `--step-4` clamp(2rem, 5vw, 3rem).
- Line height: body 1.55, serif titles 1.2. Measure: text blocks max `65ch`.

## Space and layout

- Space scale: `--space-1` 0.25rem, `--space-2` 0.5rem, `--space-3` 1rem, `--space-4` 1.5rem, `--space-5` 2.5rem, `--space-6` 4rem.
- Content width `72rem`, page padding `--space-3` (mobile) and `--space-5` (≥ 48rem).
- Breakpoint: `48rem`. Below it there is a fixed bottom nav, so add bottom padding to `main` equal to the nav height plus safe-area-inset.

## Components

**Site header** – the site name "Art Gallery" (h1, Spectral) sits on the left. From 48rem up, the nav sits on its right. Below 48rem the nav moves to a fixed bottom bar with three equal tabs, each at least 56px high.

**Nav link** – Schibsted 500. Active: ink color plus a 3px `--accent` bar (under the text on top, above it at the bottom), with `aria-current="page"`. Inactive: `--ink-muted`.

**Artwork tile (Gallery, Favorites)** – frame box of fixed height (`14rem` mobile, `16rem` desktop). The image is centered with `max-width:100%; max-height:100%; width:auto; height:auto` and a subtle "hung" shadow `--hung`: `0 1px 2px #0002, 0 8px 18px -10px #0006`. Below it is the label: title (h3, Spectral, step-1) and artist (ink-muted). The heart button sits at the right of the label row. Grid: `repeat(auto-fill, minmax(15rem, 1fr))`, gap `--space-5` vertical and `--space-4` horizontal.

**Favorite button** – 44×44 circle, transparent on the wall, outline icon in ink. Pressed: filled `--accent`. The name is always "Favorite" and the state comes from `aria-pressed`.

**Spotlight** – the artwork large (max-height `70vh`, never cropped), with the wall label beside it ≥ 48rem and below it on mobile: title (h2, step-4 Spectral), artist, year, the heart and a text link "View details".

**Details** – a "Back to the gallery" link first. Then the room band (full width, `--room` background): the image contained with max-height `75vh` and the deeper shadow `--hung-room`: `0 2px 4px #0004, 0 24px 48px -24px #000a`. Below it, on the wall, two columns from 48rem: the label (h2 title, artist, year, genre as `dl`) plus the palette on the left, and the comments on the right.

**Palette** – 2.75rem swatches with a 1px `#0003` ring and the hex value in small text under each. The `aria-label` is the hex value.

**Comments** – a list with the newest last, each with the text and a `<time>` in ink-muted. Form: visible label "Comment", a textarea on `--wall-raised` with a `--line` border, and an "Add comment" button (ink background, wall text, 44px high).

**States** – loading (`role="status"`), error (`role="alert"` plus a hint), empty and not-found each come with a short line of explanation and one link.
