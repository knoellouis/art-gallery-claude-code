import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import CollectionPage from "./CollectionPage";
import type { ArtPiece } from "../types";

const artPieces: ArtPiece[] = [
  {
    slug: "wheat-field-with-cypresses",
    artist: "Vincent van Gogh",
    name: "Wheat Field with Cypresses",
    imageSource:
      "https://example-apis.vercel.app/assets/art/wheat-field-with-cypresses.jpg",
    year: "1889",
    genre: "Post-Impressionism",
    colors: ["#37412E", "#8D7332", "#838665", "#718F98", "#9DA59E"],
  },
  {
    slug: "the-harvesters",
    artist: "Pieter Bruegel the Elder",
    name: "The Harvesters",
    imageSource:
      "https://example-apis.vercel.app/assets/art/the-harvesters.jpg",
    year: "1565",
    genre: "Northern Renaissance",
    colors: ["#5C5531", "#C2A457", "#8A7A49", "#A9A68D", "#33331F"],
  },
];

function renderCollection(pieces: ArtPiece[]) {
  render(
    <CollectionPage
      title="Gallery"
      pieces={pieces}
      isFavorite={() => false}
      onToggleFavorite={() => {}}
      emptyState={<p>Nothing here yet</p>}
    />,
    { wrapper: MemoryRouter }
  );
}

describe("CollectionPage", () => {
  it("shows the title and the number of artworks", () => {
    renderCollection(artPieces);

    expect(
      screen.getByRole("heading", { level: 2, name: "Gallery" })
    ).toBeInTheDocument();
    expect(screen.getByText("2 artworks")).toBeInTheDocument();
    expect(screen.queryByText("Nothing here yet")).not.toBeInTheDocument();
  });

  it("uses the singular for one artwork", () => {
    renderCollection([artPieces[0]]);

    expect(screen.getByText("1 artwork")).toBeInTheDocument();
  });

  it("shows the empty state when there are no art pieces", () => {
    renderCollection([]);

    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
    expect(screen.queryByText("0 artworks")).not.toBeInTheDocument();
  });
});
