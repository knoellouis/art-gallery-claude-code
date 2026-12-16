import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import ArtPieceDetailsPage from "./ArtPieceDetailsPage";
import type { ArtPiece, ArtPieceComment } from "../types";

const pieces: ArtPiece[] = [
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

function renderPage(
  path: string,
  {
    isFavorite = () => false,
    onToggleFavorite = () => {},
    getComments = () => [],
    onAddComment = () => {},
  }: {
    isFavorite?: (slug: string) => boolean;
    onToggleFavorite?: (slug: string) => void;
    getComments?: (slug: string) => ArtPieceComment[];
    onAddComment?: (slug: string, text: string) => void;
  } = {}
) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/art-pieces/:slug"
          element={
            <ArtPieceDetailsPage
              pieces={pieces}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
              getComments={getComments}
              onAddComment={onAddComment}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("ArtPieceDetailsPage", () => {
  it("shows the art piece that matches the slug in the URL", () => {
    renderPage("/art-pieces/the-harvesters");

    expect(
      screen.getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Wheat Field with Cypresses" })
    ).not.toBeInTheDocument();
  });

  it("shows Art piece not found for an unknown slug", () => {
    renderPage("/art-pieces/does-not-exist");

    expect(screen.getByText("Art piece not found")).toBeInTheDocument();
  });

  it("passes the favorite status and toggles it with the slug", async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    renderPage("/art-pieces/the-harvesters", {
      isFavorite: (slug) => slug === "the-harvesters",
      onToggleFavorite,
    });

    const button = screen.getByRole("button", { name: "Favorite" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(onToggleFavorite).toHaveBeenCalledWith("the-harvesters");
  });

  it("shows the comments of the art piece and adds a comment with the slug", async () => {
    const user = userEvent.setup();
    const onAddComment = vi.fn();
    renderPage("/art-pieces/the-harvesters", {
      getComments: (slug) =>
        slug === "the-harvesters"
          ? [
              {
                text: "Love the golden fields.",
                date: "2026-03-14T09:30:00.000Z",
              },
            ]
          : [],
      onAddComment,
    });

    const comments = screen.getByRole("region", { name: "Comments" });
    expect(
      within(comments).getByText("Love the golden fields.")
    ).toBeInTheDocument();

    await user.type(
      screen.getByRole("textbox", { name: "Comment" }),
      "So calm."
    );
    await user.click(screen.getByRole("button", { name: "Add comment" }));
    expect(onAddComment).toHaveBeenCalledWith("the-harvesters", "So calm.");
  });

  it("links back to the gallery for an unknown slug", () => {
    renderPage("/art-pieces/does-not-exist");
    expect(
      screen.getByRole("link", { name: "Back to the gallery" })
    ).toHaveAttribute("href", "/art-pieces");
  });

  it("makes Art piece not found the page heading", () => {
    renderPage("/art-pieces/does-not-exist");
    expect(
      screen.getByRole("heading", { level: 2, name: "Art piece not found" })
    ).toBeInTheDocument();
  });

  it("explains that an unknown art piece is not in the collection", () => {
    renderPage("/art-pieces/does-not-exist");
    expect(
      screen.getByText("This artwork isn't in the collection.")
    ).toBeInTheDocument();
  });
});
