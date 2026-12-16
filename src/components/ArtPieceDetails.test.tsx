import { render, screen } from "@testing-library/react";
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

function renderDetails() {
  render(
    <MemoryRouter>
      <ArtPieceDetails piece={piece} />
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
});
