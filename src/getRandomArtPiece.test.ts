import { getRandomArtPiece } from "./getRandomArtPiece";
import type { ArtPiece } from "./types";

function artPiece(slug: string): ArtPiece {
  return {
    slug,
    artist: `Artist of ${slug}`,
    name: `Title of ${slug}`,
    imageSource: `https://example.com/${slug}.jpg`,
    year: "2000",
    genre: `Genre of ${slug}`,
    colors: ["#37412E", "#8D7332"],
  };
}

const artPieces = [artPiece("first"), artPiece("middle"), artPiece("last")];

describe("getRandomArtPiece", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the art piece at the random position", () => {
    expect(getRandomArtPiece(artPieces, () => 0)).toBe(artPieces[0]);
    expect(getRandomArtPiece(artPieces, () => 0.99)).toBe(artPieces[2]);
  });

  it("uses Math.random by default", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    expect(getRandomArtPiece(artPieces)).toBe(artPieces[1]);
  });
});
