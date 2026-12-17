# Plan: #31 Cover the Remaining Branches

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/31

## Context

Since the gallery redesign (#27), SonarQube Cloud reports 99.1% coverage on new code: no line is uncovered, but 5 conditions are. A local `npm run coverage` shows the same branches (lcov `BRDA` entries with 0 hits):

- `src/components/SpotlightPage.tsx:27–28` – `dimensions?.width` / `?.height`: the fixtures have no `dimensions`, so the "has dimensions" side never runs.
- `src/components/ArtPieceDetails.tsx:38–39` – `piece.dimensions?.width` / `?.height`: same.
- `src/getRoomColor.ts:23` – the WCAG luminance formula's `value <= 0.03928` side (channel values 0–10): no test color is that dark.

(`src/index.tsx` also shows up locally but is excluded from coverage in `sonar-project.properties`.)

This issue adds tests only. The first two also close a real gap: the gallery-design rule "reserve image space" is tested for `ArtPiecePreview` (`sets width and height from the dimensions`) but not for the Spotlight or details images.

## 1. Summary

Add tests that render the Spotlight and details pages with an art piece that has `dimensions`, and tests that send a very dark color through `getRoomColor`/`contrastRatio`. No application code changes.

## 2. Acceptance criteria → tests

| #   | Criterion                                                                               | Test file                                 | Test                                                                                                                                                                                |
| --- | --------------------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Spotlight and details images get `width`/`height` from `dimensions`                     | `src/components/SpotlightPage.test.tsx`   | `sets width and height from the dimensions`                                                                                                                                         |
|     |                                                                                         | `src/components/ArtPieceDetails.test.tsx` | `sets width and height from the dimensions`                                                                                                                                         |
| 2   | `getRoomColor` is tested with a very dark palette (both sides of the luminance formula) | `src/getRoomColor.test.ts`                | `keeps a near-black palette color as the room` (`["#8A7A49", "#050505"]` → `"#050505"`), `measures black on white at the maximum 21:1` (`contrastRatio("#000000", "#FFFFFF")` ≈ 21) |
| 3   | Coverage is 100% on the app files                                                       | –                                         | Checked with `npm run coverage` (no `BRDA` with 0 hits outside `src/index.tsx`) and the SonarQube Cloud result on the PR                                                            |

The 21:1 test is what makes criterion 2 meaningful: with the wrong formula for dark channels, black on white comes out at about 20.7:1, so the test fails. The near-black palette test alone would still pass with a wrong formula.

How each test is written, following the existing tests:

- **Spotlight:** `vi.spyOn(Math, "random")` picks a piece, render in `MemoryRouter` (as the existing tests do), with a piece that has `dimensions: { width: 1920, height: 1528 }`; assert `width`/`height` on the image found by role and its alt text.
- **Details:** `renderDetails` always uses the shared `piece`, so this test renders `ArtPieceDetails` directly with `{ ...piece, dimensions }`. `renderDetails` itself is not changed.

**TDD note:** the code already works, so these tests pass when first run. As in #13, each is proven with a deliberate break, then the code is restored and verified with `cmp`:

- Spotlight / details: drop the `width`/`height` attributes → the matching test fails.
- `getRoomColor`: use the gamma branch for every channel (remove the `<= 0.03928` case) → the 21:1 test fails.

## 3. Files to change

- `src/components/SpotlightPage.test.tsx` – one new test.
- `src/components/ArtPieceDetails.test.tsx` – one new test.
- `src/getRoomColor.test.ts` – two new tests.

No application code, existing tests, config or Sonar settings change.

## 4. Order of work

1 (Spotlight, then details) → 2 (`getRoomColor`) → 3 (coverage report), then all CLAUDE.md checks.

## 5. Out of scope

Changes to application code (for example the 3-digit hex case in `getRoomColor`), a shared test fixture module, and tests beyond these branches.

## 6. Open questions

None.

## Verification

- `npm run check`, `npm run lint`, `npm run test:run`, `npm run format:check`, `npm run build` all exit 0 (108 tests: 104 + 4).
- `npm run coverage`: every app file at 100% statements, branches, functions and lines; no uncovered `BRDA` entries except in the excluded `src/index.tsx`.
- Each new test seen failing once under its deliberate break, then passing with the restored code.
- After the PR: SonarQube Cloud shows 100% coverage on new code.

## After approval

Branch `feature/31-cover-remaining-branches` from an up-to-date `main`; save this plan as `docs/plans/31-cover-remaining-branches.md` (Prettier-formatted); commit only that file as `docs: add plan for #31`. Next step: `/tdd-feature docs/plans/31-cover-remaining-branches.md`.
