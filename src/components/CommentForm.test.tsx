import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CommentForm from "./CommentForm";

function renderForm() {
  const onSubmitComment = vi.fn();
  render(<CommentForm onSubmitComment={onSubmitComment} />);
  return {
    onSubmitComment,
    field: screen.getByRole("textbox", { name: "Comment" }),
    button: screen.getByRole("button", { name: "Add comment" }),
  };
}

describe("CommentForm", () => {
  it("shows a text field and a submit button", () => {
    renderForm();

    expect(
      screen.getByRole("textbox", { name: "Comment" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add comment" })).toHaveAttribute(
      "type",
      "submit"
    );
  });

  it("submits the text and clears the field", async () => {
    const user = userEvent.setup();
    const { onSubmitComment, field, button } = renderForm();

    await user.type(field, "  Love the golden fields.  ");
    await user.click(button);

    expect(onSubmitComment).toHaveBeenCalledTimes(1);
    expect(onSubmitComment).toHaveBeenCalledWith("Love the golden fields.");
    expect(field).toHaveValue("");
  });

  it("does not submit an empty comment", async () => {
    const user = userEvent.setup();
    const { onSubmitComment, button } = renderForm();

    await user.click(button);

    expect(onSubmitComment).not.toHaveBeenCalled();
  });

  it("does not submit a comment of only spaces", async () => {
    const user = userEvent.setup();
    const { onSubmitComment, field, button } = renderForm();

    await user.type(field, "   ");
    await user.click(button);

    expect(onSubmitComment).not.toHaveBeenCalled();
  });
});
