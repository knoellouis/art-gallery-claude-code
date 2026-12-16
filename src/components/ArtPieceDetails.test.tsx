import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import ArtPieceDetails from "./ArtPieceDetails";
import type { ArtPiece } from "../types";

const piece: ArtPiece = {
  slug: "the-harvesters",
  artist: "Pieter Bruegel the Elder",
  name: "The Harvesters",
  imageSource: "https://example-apis.vercel.app/assets/art/the-harvesters.jpg",
  year: "1565",
  genre: "Northern Renaissance",
};

function renderDetails(isFavorite = false, onToggleFavorite = () => {}) {
  render(
    <MemoryRouter>
      <ArtPieceDetails
        piece={piece}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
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
});
