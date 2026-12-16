import { render, screen, within } from "@testing-library/react";
import Comments from "./Comments";
import type { ArtPieceComment } from "../types";

const comments: ArtPieceComment[] = [
  { text: "Love the golden fields.", date: "2026-03-14T09:30:00.000Z" },
  {
    text: "The people resting look so calm.",
    date: "2026-03-15T18:05:00.000Z",
  },
];

describe("Comments", () => {
  it("shows a Comments section with a list of comments", () => {
    render(<Comments comments={comments} />);

    const section = screen.getByRole("region", { name: "Comments" });
    expect(within(section).getAllByRole("listitem")).toHaveLength(2);
  });

  it("shows the text of each comment", () => {
    render(<Comments comments={comments} />);

    expect(screen.getByText("Love the golden fields.")).toBeInTheDocument();
    expect(
      screen.getByText("The people resting look so calm.")
    ).toBeInTheDocument();
  });

  it("shows the date and time of each comment", () => {
    render(<Comments comments={comments} />);

    const items = screen.getAllByRole("listitem");
    comments.forEach((comment, index) => {
      const time = within(items[index]).getByText(
        new Date(comment.date).toLocaleString()
      );
      expect(time.tagName).toBe("TIME");
      expect(time).toHaveAttribute("dateTime", comment.date);
    });
  });

  it("invites the first comment when there are none", () => {
    render(<Comments comments={[]} />);
    expect(
      screen.getByText("No comments yet. Add the first one below.")
    ).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
