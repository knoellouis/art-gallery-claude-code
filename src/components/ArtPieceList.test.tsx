import { render, screen, within } from "@testing-library/react";
import ArtPieceList from "./ArtPieceList";
import type { ArtPiece } from "../types";

const artPieces: ArtPiece[] = [
  {
    slug: "wheat-field-with-cypresses",
    artist: "Vincent van Gogh",
    name: "Wheat Field with Cypresses",
    imageSource:
      "https://example-apis.vercel.app/assets/art/wheat-field-with-cypresses.jpg",
  },
  {
    slug: "the-harvesters",
    artist: "Pieter Bruegel the Elder",
    name: "The Harvesters",
    imageSource:
      "https://example-apis.vercel.app/assets/art/the-harvesters.jpg",
  },
];

describe("ArtPieceList", () => {
  it("renders one list item per art piece", () => {
    render(<ArtPieceList pieces={artPieces} />);

    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(
      within(items[0]).getByRole("heading", {
        name: "Wheat Field with Cypresses",
      })
    ).toBeInTheDocument();
    expect(
      within(items[1]).getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
  });
});
