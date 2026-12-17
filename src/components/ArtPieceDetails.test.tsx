import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import ArtPieceDetails from "./ArtPieceDetails";
import type { ArtPiece, ArtPieceComment } from "../types";

const piece: ArtPiece = {
  slug: "the-harvesters",
  artist: "Pieter Bruegel the Elder",
  name: "The Harvesters",
  imageSource: "https://example-apis.vercel.app/assets/art/the-harvesters.jpg",
  year: "1565",
  genre: "Northern Renaissance",
  colors: ["#5C5531", "#C2A457", "#8A7A49", "#A9A68D", "#33331F"],
};

function renderDetails(
  isFavorite = false,
  onToggleFavorite = () => {},
  comments: ArtPieceComment[] = [],
  onSubmitComment: (text: string) => void = () => {}
) {
  render(
    <MemoryRouter>
      <ArtPieceDetails
        piece={piece}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        comments={comments}
        onSubmitComment={onSubmitComment}
      />
    </MemoryRouter>
  );
}

describe("ArtPieceDetails", () => {
  it("shows the title as a heading", () => {
    renderDetails();
    expect(
      screen.getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
  });

  it("shows the image", () => {
    renderDetails();
    expect(
      screen.getByRole("img", {
        name: "The Harvesters by Pieter Bruegel the Elder",
      })
    ).toHaveAttribute("src", piece.imageSource);
  });

  it.each([
    ["artist", "Pieter Bruegel the Elder"],
    ["year", "1565"],
    ["genre", "Northern Renaissance"],
  ])("shows the %s", (_field, value) => {
    renderDetails();
    expect(screen.getByText(value)).toBeInTheDocument();
  });

  it("shows a back link to the gallery", () => {
    renderDetails();
    expect(
      screen.getByRole("link", { name: "Back to the gallery" })
    ).toHaveAttribute("href", "/art-pieces");
  });

  it("shows a favorite button", async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    renderDetails(true, onToggleFavorite);

    const button = screen.getByRole("button", { name: "Favorite" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(onToggleFavorite).toHaveBeenCalledTimes(1);
  });

  it("shows the comments section and the comment form", async () => {
    const user = userEvent.setup();
    const onSubmitComment = vi.fn();
    renderDetails(
      false,
      () => {},
      [{ text: "Love the golden fields.", date: "2026-03-14T09:30:00.000Z" }],
      onSubmitComment
    );

    const section = screen.getByRole("region", { name: "Comments" });
    expect(
      within(section).getByText("Love the golden fields.")
    ).toBeInTheDocument();

    await user.type(
      screen.getByRole("textbox", { name: "Comment" }),
      "So calm."
    );
    await user.click(screen.getByRole("button", { name: "Add comment" }));
    expect(onSubmitComment).toHaveBeenCalledWith("So calm.");
  });

  it("shows the color palette of the art piece", () => {
    renderDetails();

    const palette = screen.getByRole("region", { name: "Color palette" });
    piece.colors.forEach((color) => {
      expect(
        within(palette).getByRole("listitem", { name: color })
      ).toBeInTheDocument();
    });
  });

  it("paints the room in the artwork's darkest color", () => {
    renderDetails();

    const image = screen.getByRole("img", {
      name: "The Harvesters by Pieter Bruegel the Elder",
    });
    expect(image.closest("figure")).toHaveStyle({
      backgroundColor: "#33331F",
    });
  });

  it("sets width and height from the dimensions", () => {
    render(
      <MemoryRouter>
        <ArtPieceDetails
          piece={{ ...piece, dimensions: { width: 1920, height: 1415 } }}
          isFavorite={false}
          onToggleFavorite={() => {}}
          comments={[]}
          onSubmitComment={() => {}}
        />
      </MemoryRouter>
    );

    const image = screen.getByRole("img", {
      name: "The Harvesters by Pieter Bruegel the Elder",
    });
    expect(image).toHaveAttribute("width", "1920");
    expect(image).toHaveAttribute("height", "1415");
  });
});
