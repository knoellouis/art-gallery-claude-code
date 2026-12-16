import type { FormEvent } from "react";

type CommentFormProps = {
  onSubmitComment: (text: string) => void;
};

export default function CommentForm({ onSubmitComment }: CommentFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("comment")).trim();
    if (!text) {
      return;
    }
    onSubmitComment(text);
    form.reset();
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment">Comment</label>
      <textarea id="comment" name="comment" required />
      <button type="submit">Add comment</button>
    </form>
  );
}
