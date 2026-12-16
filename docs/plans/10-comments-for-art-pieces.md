# Plan: #10 Comments for Art Pieces

Issue: https://github.com/knoellouis/art-gallery-claude-code/issues/10

## Context

The details page (#7) shows an art piece with its favorite button (#8), but users cannot note their thoughts about it. Issue #10 adds a "Comments" section on the details page with the comments of that art piece (text plus date and time) and a form to add a new one. As the issue hint says, comments belong in the existing per-piece state: `ArtPieceInfo` in `src/types.ts` (state `artPiecesInfo` in `src/App.tsx`) gets a `comments` list, so a comment is stored for exactly one `slug`. `src/styles.css` already styles `.comments` (list, `time`) and `.comment-form`.

## 1. Summary

Add `ArtPieceComment = { text: string; date: string }` and `comments: ArtPieceComment[]` on `ArtPieceInfo`; a `Comments` component (section "Comments" with a list of text + `<time>`) and a `CommentForm` component (text field + submit button, no empty comments); `App` gets `getComments(slug)` and `addComment(slug, text)` (date = `new Date().toISOString()`), passed through `ArtPieceDetailsPage` to `ArtPieceDetails`, which renders both components.

## 2. Acceptance criteria → tests

Tests use Vitest globals, query by role/label/visible text and `@testing-library/user-event`. The section is a `<section aria-labelledby>` with an `<h3>Comments</h3>`, so it has role `region` and name "Comments". The field is a `<textarea>` labeled "Comment"; the button is "Add comment".

| #   | Criterion                                          | Test file                                                                                                                                                                                                                                                                                                              | Test (`it(...)`)                                                                                                                                              |
| --- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Detail view has a "Comments" section with a list   | `src/components/Comments.test.tsx`                                                                                                                                                                                                                                                                                     | `it("shows a Comments section with a list of comments")`; `src/components/ArtPieceDetails.test.tsx` › `it("shows the comments section and the comment form")` |
| 2   | Each comment's text is displayed                   | `src/components/Comments.test.tsx`                                                                                                                                                                                                                                                                                     | `it("shows the text of each comment")`                                                                                                                        |
| 3   | Each comment's date and time are displayed         | `src/components/Comments.test.tsx`                                                                                                                                                                                                                                                                                     | `it("shows the date and time of each comment")` (text = `new Date(date).toLocaleString()`, `<time dateTime={date}>`)                                          |
| 4   | A form with a text field and a submit button       | `src/components/CommentForm.test.tsx`                                                                                                                                                                                                                                                                                  | `it("shows a text field and a submit button")`                                                                                                                |
| 5   | Submitting adds the comment to this art piece only | `src/components/CommentForm.test.tsx` › `it("submits the text and clears the field")`; `src/App.test.tsx` › `it("adds a comment to the art piece on its details page")` and `it("adds a comment only to this art piece")` (comment on The Harvesters, open Wheat Field with Cypresses → not there, back → still there) |
| 6   | Empty comments cannot be submitted                 | `src/components/CommentForm.test.tsx`                                                                                                                                                                                                                                                                                  | `it("does not submit an empty comment")` and `it("does not submit a comment of only spaces")`                                                                 |

For the App tests the date is fixed with `vi.useFakeTimers({ toFake: ["Date"] })` + `vi.setSystemTime(...)` (only `Date` is faked, so `user-event` keeps working), and the expected text is computed with `toLocaleString()` in the test, so it works in any locale and time zone. Criteria 1/2/3 in `ArtPieceDetails` and 5 in `App` may pass as soon as written once the components exist; I will break the wiring on purpose for one run to prove they can fail.

## 3. Files to change

- `src/types.ts` – add `ArtPieceComment`; add `comments: ArtPieceComment[]` to `ArtPieceInfo`.
- `src/components/Comments.tsx` (new) – props `{ comments: ArtPieceComment[] }`; `<section aria-labelledby="comments-heading"><h3 id="comments-heading">Comments</h3><ul className="comments">` with `<li><p>{text}</p><time dateTime={date}>{new Date(date).toLocaleString()}</time></li>`.
- `src/components/Comments.test.tsx` (new) – criteria 1–3.
- `src/components/CommentForm.tsx` (new) – props `{ onSubmitComment: (text: string) => void }`; `<form className="comment-form">` with `<label>` "Comment" + `<textarea name="comment" required>` and `<button type="submit">Add comment</button>`; on submit: `preventDefault`, `trim()`, ignore if empty, else call `onSubmitComment(text)` and reset the form.
- `src/components/CommentForm.test.tsx` (new) – criteria 4–6.
- `src/components/ArtPieceDetails.tsx` – new props `comments`, `onSubmitComment(text)`; render `<Comments>` and `<CommentForm>` after the facts, before the back link.
- `src/components/ArtPieceDetailsPage.tsx` – new props `getComments(slug)`, `onAddComment(slug, text)`; pass them for the current piece.
- `src/App.tsx` – `getComments(slug)` and `addComment(slug, text)`; a small helper `updateInfo(slug, change)` that adds a default `{ slug, isFavorite: false, comments: [] }` if the slug has no info yet, used by both `toggleFavorite` and `addComment` (keeps one state, as the hint says; `toggleFavorite` behaviour unchanged, its tests stay green).
- `src/App.test.tsx` – the two new tests (existing tests unchanged).
- **Existing test file – render setup only:** `src/components/ArtPieceDetails.test.tsx`'s `renderDetails` helper passes the two new props (`comments` default `[]`, `onSubmitComment` default no-op); no assertion or test name changes. Plus the new test named above.

No CSS change: `.comments` and `.comment-form` already exist.

## 4. Order of work

1. Types – `ArtPieceComment`, `comments` on `ArtPieceInfo` (`toggleFavorite`'s new info gets `comments: []`; check + tests green).
2. Criteria 1, 2, 3 – `Comments`.
3. Criteria 4, 6, then the submit part of 5 – `CommentForm`.
4. Criterion 1 on the details page – `ArtPieceDetails` renders both (update `renderDetails` first).
5. Criterion 5 – state in `App` (`updateInfo`, `addComment`, `getComments`) and the two `App` tests.
6. All CLAUDE.md checks; manual look with `npm run dev`: add two comments on one piece (text + date/time shown, field cleared), open another piece → no comments, come back → both still there; empty or spaces-only submit does nothing; favorites still work.

## 5. Out of scope

- Editing or deleting comments, author names.
- Keeping comments after a reload (#12).
- A "No comments yet" message for an empty list (not in the criteria, as for #9).
- Styling changes (existing `.comments` / `.comment-form` styles are used).

## 6. Open questions

- **Labels:** field labeled "Comment" (a multi-line `<textarea>`), button "Add comment", section heading "Comments" as an `<h3>` (the piece's title is the `<h2>`). OK?
- **"Empty":** a comment of only spaces also counts as empty and is not submitted; text is stored trimmed. OK?
- **Changing an existing test file:** only `renderDetails` in `ArtPieceDetails.test.tsx` gets the two new props; no assertion or test name changes. Approving the plan approves exactly this change.

## Verification

- `npm run test:run`: new and existing tests pass.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` exit 0; `npm run coverage` keeps every app file at 100%.
- Manual (`npm run dev`): as in step 6 above; no console warnings.

## After approval

Branch `feature/10-comments-for-art-pieces` from an up-to-date `main`; save this plan as `docs/plans/10-comments-for-art-pieces.md` (Prettier-formatted); commit only that file as `docs: add plan for #10`. Next step: `/tdd-feature docs/plans/10-comments-for-art-pieces.md`.
