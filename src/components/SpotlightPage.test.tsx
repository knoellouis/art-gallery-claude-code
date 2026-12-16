import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SpotlightPage from "./SpotlightPage";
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

describe("SpotlightPage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows the image of the selected art piece", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    render(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />
    );

    expect(
      screen.getByRole("img", {
        name: "The Harvesters by Pieter Bruegel the Elder",
      })
    ).toHaveAttribute("src", artPieces[1].imageSource);
  });

  it("shows the artist's name of the selected art piece", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    render(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />
    );

    expect(screen.getByText("Pieter Bruegel the Elder")).toBeInTheDocument();
  });

  it("keeps the same art piece when it re-renders", () => {
    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    const { rerender } = render(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />
    );

    random.mockReturnValue(0.99);
    rerender(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />
    );

    expect(screen.getByText("Vincent van Gogh")).toBeInTheDocument();
    expect(
      screen.queryByText("Pieter Bruegel the Elder")
    ).not.toBeInTheDocument();
  });

  it("shows a favorite button for the spotlight piece", async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    render(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={(slug) => slug === "the-harvesters"}
        onToggleFavorite={onToggleFavorite}
      />
    );

    const button = screen.getByRole("button", { name: "Favorite" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(onToggleFavorite).toHaveBeenCalledWith("the-harvesters");
  });
});
