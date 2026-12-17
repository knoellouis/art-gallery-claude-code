import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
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
      />,
      { wrapper: MemoryRouter }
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
      />,
      { wrapper: MemoryRouter }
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
      />,
      { wrapper: MemoryRouter }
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
      />,
      { wrapper: MemoryRouter }
    );

    const button = screen.getByRole("button", { name: "Favorite" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(onToggleFavorite).toHaveBeenCalledWith("the-harvesters");
  });

  it("shows the title of the spotlight piece", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    render(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />,
      { wrapper: MemoryRouter }
    );

    expect(
      screen.getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
  });

  it("links to the details page of the spotlight piece", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    render(
      <SpotlightPage
        pieces={artPieces}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />,
      { wrapper: MemoryRouter }
    );

    expect(screen.getByRole("link", { name: "View details" })).toHaveAttribute(
      "href",
      "/art-pieces/the-harvesters"
    );
  });

  it("sets width and height from the dimensions", () => {
    render(
      <SpotlightPage
        pieces={[
          { ...artPieces[1], dimensions: { width: 1920, height: 1415 } },
        ]}
        isFavorite={() => false}
        onToggleFavorite={() => {}}
      />,
      { wrapper: MemoryRouter }
    );

    const image = screen.getByRole("img", {
      name: "The Harvesters by Pieter Bruegel the Elder",
    });
    expect(image).toHaveAttribute("width", "1920");
    expect(image).toHaveAttribute("height", "1415");
  });
});
