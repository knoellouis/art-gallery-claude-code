# Plan: #6 App Navigation Design

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/6

## Context

The app now has two pages: Spotlight on `/` (#5) and Gallery on `/art-pieces` (#4), both rendered by `<Routes>` in `src/App.tsx` below a shared `<h1>Art Gallery</h1>`. There is no way to move between them except typing the URL, and unknown URLs render only the heading. Issue #6 adds a `Navigation` component with "Spotlight" and "Gallery" links, rendered once in `App.tsx` so it appears on every page, highlights the current page's link, and shows "Page not found" for unknown URLs. `src/styles.css` already styles `nav` (fixed bar at the bottom), `nav a` and `nav a.active`, so React Router's `NavLink` (which adds the `active` class and `aria-current="page"`) fits without CSS changes.

## 1. Summary

Add `src/components/Navigation.tsx` with two `NavLink`s ("Spotlight" → `/` with `end`, "Gallery" → `/art-pieces`), render it once in `App.tsx` outside `<Routes>`, and add a catch-all route `*` that shows "Page not found".

## 2. Acceptance criteria → tests

Tests use Vitest globals, query by role or visible text, and `@testing-library/user-event` (already installed) for clicks.

| #    | Criterion                                          | Test file                            | Test (`it(...)`)                                                                                                                                                                                                                                                     |
| ---- | -------------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | A navigation link labeled "Spotlight" is displayed | `src/components/Navigation.test.tsx` | `it("shows a Spotlight link to /")` (role `link`, name "Spotlight", `href="/"`)                                                                                                                                                                                      |
| 2    | A navigation link labeled "Gallery" is displayed   | `src/components/Navigation.test.tsx` | `it("shows a Gallery link to /art-pieces")`                                                                                                                                                                                                                          |
| 5    | The link of the current page is highlighted        | `src/components/Navigation.test.tsx` | `it("highlights only the Spotlight link on /")` and `it("highlights only the Gallery link on /art-pieces")` (current link has class `active` and `aria-current="page"`, the other has neither; these tests cannot prove `end` on `/` – see the note below the table) |
| 3    | Clicking "Spotlight" shows the Spotlight page      | `src/App.test.tsx`                   | `it("shows the Spotlight page after clicking Spotlight")` (start on `/art-pieces`, Math.random → 0, click → spotlight image "Wheat Field with Cypresses by Vincent van Gogh"; gallery list gone)                                                                     |
| 4    | Clicking "Gallery" shows the Gallery page          | `src/App.test.tsx`                   | `it("shows the Gallery page after clicking Gallery")` (start on `/`, click → list with both art pieces)                                                                                                                                                              |
| 6    | Unknown URLs show "Page not found"                 | `src/App.test.tsx`                   | `it("shows Page not found on an unknown URL")` (`/does-not-exist`)                                                                                                                                                                                                   |
| Task | Navigation rendered once, on all pages             | `src/App.test.tsx`                   | `it("shows the navigation once on every page")` (for `/`, `/art-pieces`, `/does-not-exist`: exactly one `navigation` landmark)                                                                                                                                       |

**Note added during implementation:** in React Router 8 a `NavLink` to `/` is only active on `/` anyway, so the highlighting tests pass with or without `end`. `end` is kept because the issue's hint asks for it, but no test can tell whether it is there.

The "visually highlighted" part is the existing CSS rule `nav a.active` (white, underlined); the tests check the `active` class it relies on, and the manual check below confirms the look. Existing tests stay unchanged; new `App` tests reuse `renderApp` and `stubFetch`.

## 3. Files to change

- `src/components/Navigation.tsx` (new) – `<nav aria-label="Main">` with `<NavLink to="/" end>Spotlight</NavLink>` and `<NavLink to="/art-pieces">Gallery</NavLink>`. No `<ul>`, so the existing test "shows an error message when loading fails" (asserts no `list` on the page) stays valid.
- `src/components/Navigation.test.tsx` (new) – criteria 1, 2, 5 (renders `Navigation` inside `MemoryRouter`).
- `src/App.tsx` – return a fragment: `<main>` (heading + routes) followed by `<Navigation />`; add `<Route path="*" element={<p>Page not found</p>} />`.
- `src/App.test.tsx` – add the four tests above (no change to existing tests).

## 4. Order of work

1. Criteria 1, 2 – `Navigation` with both links.
2. Criterion 5 – highlighting via `NavLink` (`end` on `/`).
3. Task – render `Navigation` once in `App.tsx` (navigation on every page).
4. Criteria 4, 3 – clicking Gallery, clicking Spotlight.
5. Criterion 6 – catch-all "Page not found" route.
6. All CLAUDE.md checks; manual look with `npm run dev`: bottom bar with both links, current link white and underlined, clicking switches pages, `/foo` shows "Page not found".

## 5. Out of scope

- A "Favorites" link and page (#9), details page and links from art pieces (#7).
- Styling changes: the existing `nav` / `nav a.active` CSS is used as is.
- A separate `NotFoundPage` component or a link back home on the not-found page.

## 6. Open questions

- The "Page not found" message is a plain paragraph inside `<main>` below the "Art Gallery" heading, with the navigation still visible. OK?

## Verification

- `npm run test:run`: all new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` covers `Navigation.tsx` and `App.tsx` fully.
- Manual (`npm run dev`): navigation bar on `/`, `/art-pieces` and `/foo`; the current page's link is highlighted; clicks switch pages without a reload; `/foo` shows "Page not found".

## After approval

Branch `feature/6-app-navigation-design` from an up-to-date `main`; save this plan as `docs/plans/6-app-navigation-design.md` (Prettier-formatted); commit only that file as `docs: add plan for #6`. Next step: `/tdd-feature docs/plans/6-app-navigation-design.md`.
