# Plan: #4 Gallery Page

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/4

## Context

The setup issues are done; `src/App.tsx` still only shows an "Art Gallery" heading. Issue #4 is the first user story: show all art pieces from `https://example-apis.vercel.app/api/art` (image, title, artist) on the route `/art-pieces`. Following the issue's hint, the data is fetched once in `App.tsx` with `useSWR` and passed down as props, so the later pages (Spotlight #5, Details #7, Favorites #9) can reuse it. `src/styles.css` already has the classes `.art-list` and `.art-piece` (with `.art-piece h2` / `p` / `img`), so the markup uses them.

## 1. Summary

Add an `ArtPiece` type, a `fetcher` that returns `ArtPiece[]` and throws on a failed response, an `ArtPieceList` and an `ArtPiecePreview` component, and a route `/art-pieces` in `App.tsx` that fetches with `useSWR` and shows a loading state, an error state or the list.

## 2. Acceptance criteria → tests

All tests use Vitest globals and query by role or visible text. Test data: two art pieces typed as `ArtPiece[]`, defined in each test file.

| #    | Criterion                                        | Test file                                 | Test (`it(...)`)                                                                                                                                         |
| ---- | ------------------------------------------------ | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | All art pieces are displayed in a list           | `src/components/ArtPieceList.test.tsx`    | `it("renders one list item per art piece")`                                                                                                              |
| 2    | Each art piece's image is displayed              | `src/components/ArtPiecePreview.test.tsx` | `it("shows the image with the title and artist as alt text")` (role `img`, name "Wheat Field with Cypresses by Vincent van Gogh", `src` = `imageSource`) |
| 3    | Each art piece's title is displayed              | `src/components/ArtPiecePreview.test.tsx` | `it("shows the title as a heading")`                                                                                                                     |
| 4    | Each art piece's artist's name is displayed      | `src/components/ArtPiecePreview.test.tsx` | `it("shows the artist's name")`                                                                                                                          |
| 5    | The list is available on the route `/art-pieces` | `src/App.test.tsx`                        | `it("shows the fetched art pieces on /art-pieces")` (fetch stubbed; both titles appear; fetch called with the API URL)                                   |
| Task | Loading state                                    | `src/App.test.tsx`                        | `it("shows a loading message while the art pieces load")`                                                                                                |
| Task | Error state                                      | `src/App.test.tsx`                        | `it("shows an error message when loading fails")`                                                                                                        |
| Task | `fetcher` returns `ArtPiece[]` / throws          | `src/fetcher.test.ts`                     | `it("returns the art pieces from the response")`, `it("throws an error when the response is not ok")`                                                    |

Test setup in `App.test.tsx`: a helper `renderApp(path)` renders `<App />` inside `<MemoryRouter initialEntries={[path]}>` and `<SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>` (fresh SWR cache per test); `fetch` is stubbed with `vi.stubGlobal("fetch", vi.fn(...))` and restored with `vi.unstubAllGlobals()` in `afterEach`. No real network calls.

## 3. Files to change

- `src/types.ts` (new) – `export type ArtPiece = { slug: string; artist: string; name: string; imageSource: string }` (only the properties used).
- `src/fetcher.ts` (new) – `fetcher(url: string): Promise<ArtPiece[]>`; throws `Error` when `!response.ok`.
- `src/fetcher.test.ts` (new) – the two fetcher tests.
- `src/components/ArtPiecePreview.tsx` (new) – props `{ imageSource, name, artist }`; renders `<article className="art-piece">` with `<img src alt="{name} by {artist}">`, `<h2>{name}</h2>`, `<p>{artist}</p>`.
- `src/components/ArtPiecePreview.test.tsx` (new) – criteria 2–4.
- `src/components/ArtPieceList.tsx` (new) – props `{ pieces: ArtPiece[] }`; `<ul className="art-list">` with one `<li key={slug}>` + `ArtPiecePreview` per piece.
- `src/components/ArtPieceList.test.tsx` (new) – criterion 1.
- `src/App.tsx` – `useSWR<ArtPiece[]>("https://example-apis.vercel.app/api/art", fetcher)`; keeps the `<h1>Art Gallery</h1>`; while loading "Loading art pieces…", on error "Could not load the art pieces."; `<Routes>` with `<Route path="/art-pieces" element={<ArtPieceList pieces={artPieces} />} />`.
- `src/App.test.tsx` – **changes an existing test file** (see open questions): the smoke test `renders the Art Gallery heading` keeps its name and assertion but renders through `renderApp("/")` (router + stubbed fetch), because `App` now uses `<Routes>` and `useSWR`, which need a router and would otherwise call the real API. Adds the route, loading and error tests.

## 4. Order of work

1. Task – `ArtPiece` type and `fetcher` (`fetcher.test.ts`: success, then not ok).
2. Criteria 3, 2, 4 – `ArtPiecePreview` (title, image, artist).
3. Criterion 1 – `ArtPieceList`.
4. Existing smoke test – move it to `renderApp("/")` (still green, same assertion).
5. Criterion 5 – route `/art-pieces` in `App.tsx` with `useSWR`.
6. Tasks – loading state, then error state in `App.tsx`.
7. All checks from CLAUDE.md, plus a manual look at `npm run dev` → `http://localhost:3000/art-pieces` (images, titles, artists from the real API).

## 5. Out of scope

- Spotlight page and content on `/` (#5), navigation (#6), details page and links from the previews (#7), favorites (#8, #9), comments (#10), color palette (#11).
- Styling changes: the existing `.art-list` / `.art-piece` styles are used as they are.
- Retry after a failed fetch, image size reservation, sorting/filtering (idea templates).

## 6. Open questions

- **Changing the existing test `src/App.test.tsx`:** CLAUDE.md forbids changing a test to make it pass. Here the assertion stays the same; only the render setup changes (router + stubbed fetch), because `App` needs them now. Approving this plan approves exactly that change.
- What `/` shows until the Spotlight story: only the "Art Gallery" heading (no route matches). OK for now?

## Verification

- `npm run test:run`: all new tests and the smoke test pass; `npm run coverage` covers `App.tsx`, `fetcher.ts` and both components.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0.
- Manual: `npm run dev`, open `/art-pieces`, see all art pieces with image, title and artist; a loading message flashes first.

## After approval

Branch `feature/4-gallery-page` from an up-to-date `main`; save this plan as `docs/plans/4-gallery-page.md` (Prettier-formatted); commit only that file as `docs: add plan for #4`. Next step: `/tdd-feature docs/plans/4-gallery-page.md`.
