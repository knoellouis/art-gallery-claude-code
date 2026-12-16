# Plan: #12 Bonus - Persist Favorites and Comments in the Browser

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/12

## Context

Favorites (#8) and comments (#10) live in one `useState<ArtPieceInfo[]>` in `src/App.tsx`, so a page reload loses them. Issue #12 saves this list in the browser's `localStorage` and reads it back on start. The art pieces themselves are still fetched from the API; only our own info is stored. The issue hint suggests a lazy initial value for `useState` and a `useEffect` that writes on every change.

## 1. Summary

Add a small module `src/artPiecesInfoStorage.ts` with `loadArtPiecesInfo()` (reads key `"art-pieces-info"`, returns `[]` when nothing or something unreadable is stored) and `saveArtPiecesInfo(infos)` (writes it as JSON). `App` uses `useState<ArtPieceInfo[]>(loadArtPiecesInfo)` and a `useEffect` that calls `saveArtPiecesInfo(artPiecesInfo)` whenever the state changes.

## 2. Acceptance criteria → tests

A reload is simulated in `App` tests by `cleanup()` (Testing Library) and rendering the app again with the existing `renderApp(path)` helper; jsdom's `localStorage` stays in between, like in a browser.

| #   | Criterion                                         | Test file                          | Test (`it(...)`)                                                                                                                                          |
| --- | ------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Favorites are persisted across reloads            | `src/App.test.tsx`                 | `it("keeps favorites after a reload")` (mark The Harvesters as favorite in the gallery, reload on `/favorites` → it is listed with `aria-pressed="true"`) |
| 1   | Comments are persisted across reloads             | `src/App.test.tsx`                 | `it("keeps comments after a reload")` (add a comment on The Harvesters, reload on its details page → comment still shown)                                 |
| 1   | Saving / loading itself                           | `src/artPiecesInfoStorage.test.ts` | `it("returns the saved info")` (save, then load → same list)                                                                                              |
| 2   | Without data in local storage the app still works | `src/artPiecesInfoStorage.test.ts` | `it("returns an empty list when nothing is saved")`                                                                                                       |
| 2   | (robust start)                                    | `src/artPiecesInfoStorage.test.ts` | `it("returns an empty list when the saved value is not valid JSON")`                                                                                      |
| 2   | (app level)                                       | `src/App.test.tsx`                 | `it("starts without favorites when nothing is saved")` (empty storage → gallery shows, every Favorite button has `aria-pressed="false"`)                  |

Tests that pass immediately (e.g. the App-level empty-storage test, which mostly matches today's behaviour) get a deliberate-failure run (e.g. `loadArtPiecesInfo` returning a hard-coded favorite) to prove they can fail.

## 3. Files to change

- `src/artPiecesInfoStorage.ts` (new) – `loadArtPiecesInfo(): ArtPieceInfo[]` (`localStorage.getItem`, handle `null`, `JSON.parse` in `try/catch`, typed as `ArtPieceInfo[]`) and `saveArtPiecesInfo(infos: ArtPieceInfo[])` (`setItem(key, JSON.stringify(infos))`).
- `src/artPiecesInfoStorage.test.ts` (new) – the three storage tests.
- `src/App.tsx` – `useState<ArtPieceInfo[]>(loadArtPiecesInfo)` and `useEffect(() => saveArtPiecesInfo(artPiecesInfo), [artPiecesInfo])`.
- `src/App.test.tsx` – the three new App tests (imports `cleanup`).
- **`src/setupTests.ts` – add `afterEach(() => localStorage.clear())`.** Once the app saves to `localStorage`, data from one test (e.g. a favorite) would leak into the next test in the same file and could break existing tests. Clearing it in the shared setup isolates every test without changing any existing test.

No change to components, types or CSS.

## 4. Order of work

1. Test isolation – `localStorage.clear()` in `setupTests.ts` (all existing tests stay green).
2. Criterion 2 – storage module: empty list when nothing / invalid JSON is saved.
3. Criterion 1 – storage module: save, then load returns the same list.
4. Criterion 1 – `App` loads and saves: "keeps favorites after a reload", "keeps comments after a reload".
5. Criterion 2 – `App` without saved data (with the deliberate-failure check).
6. All CLAUDE.md checks; manual check with `npm run dev` (below).

## 5. Out of scope

- Storing the fetched art pieces (they always come from the API).
- Syncing between browser tabs (`storage` event), clearing saved data from the UI, migrating or validating the shape of old saved data beyond "not valid JSON".
- Edit/delete comments, a reset button, other stories.

## 6. Open questions

- **Invalid saved data:** the issue only asks for "no data". I plan to also return an empty list when the stored value is not valid JSON (`try/catch`), so a broken entry can't crash the app on start. OK to include?
- **Shared test setup:** clearing `localStorage` after every test in `src/setupTests.ts` is a change to the test setup, not to any test. Approving the plan approves this.
- **Storage key:** `"art-pieces-info"`.

## Verification

- `npm run test:run`: new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` keeps every app file at 100%.
- Manual (`npm run dev`): mark two favorites and add a comment, reload → favorites (gallery, favorites page) and the comment with its date are still there; DevTools → `localStorage["art-pieces-info"]` holds the JSON; delete the key and reload → the app works with no favorites/comments; set the key to `not json` and reload → the app still works; no console warnings.

## After approval

Branch `feature/12-persist-favorites-and-comments` from an up-to-date `main`; save this plan as `docs/plans/12-persist-favorites-and-comments.md` (Prettier-formatted); commit only that file as `docs: add plan for #12`. Next step: `/tdd-feature docs/plans/12-persist-favorites-and-comments.md`.
