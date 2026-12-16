import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import ArtPieceList from "./ArtPieceList";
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

describe("ArtPieceList", () => {
  it("renders one list item per art piece", () => {
    render(
      <MemoryRouter>
        <ArtPieceList
          pieces={artPieces}
          isFavorite={() => false}
          onToggleFavorite={() => {}}
        />
      </MemoryRouter>
    );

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

  it("links each art piece to its details page", () => {
    render(
      <MemoryRouter>
        <ArtPieceList
          pieces={artPieces}
          isFavorite={() => false}
          onToggleFavorite={() => {}}
        />
      </MemoryRouter>
    );

    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(within(items[0]).getByRole("link")).toHaveAttribute(
      "href",
      "/art-pieces/wheat-field-with-cypresses"
    );
    expect(within(items[1]).getByRole("link")).toHaveAttribute(
      "href",
      "/art-pieces/the-harvesters"
    );
  });

  it("shows a favorite button for each art piece", async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    render(
      <MemoryRouter>
        <ArtPieceList
          pieces={artPieces}
          isFavorite={(slug) => slug === "the-harvesters"}
          onToggleFavorite={onToggleFavorite}
        />
      </MemoryRouter>
    );

    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    const firstButton = within(items[0]).getByRole("button", {
      name: "Favorite",
    });
    const secondButton = within(items[1]).getByRole("button", {
      name: "Favorite",
    });
    expect(firstButton).toHaveAttribute("aria-pressed", "false");
    expect(secondButton).toHaveAttribute("aria-pressed", "true");
    expect(within(items[0]).getByRole("link")).not.toContainElement(
      firstButton
    );

    await user.click(firstButton);
    expect(onToggleFavorite).toHaveBeenCalledWith("wheat-field-with-cypresses");
  });
});
