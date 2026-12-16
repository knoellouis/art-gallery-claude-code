import { loadArtPiecesInfo, saveArtPiecesInfo } from "./artPiecesInfoStorage";
import type { ArtPieceInfo } from "./types";

describe("artPiecesInfoStorage", () => {
  it("returns an empty list when nothing is saved", () => {
    expect(loadArtPiecesInfo()).toEqual([]);
  });

  it("returns an empty list when the saved value is not valid JSON", () => {
    localStorage.setItem("art-pieces-info", "not json");

    expect(loadArtPiecesInfo()).toEqual([]);
  });

  it("returns the saved info", () => {
    const infos: ArtPieceInfo[] = [
      {
        slug: "the-harvesters",
        isFavorite: true,
        comments: [
          { text: "Love the golden fields.", date: "2026-03-14T09:30:00.000Z" },
        ],
      },
      { slug: "wheat-field-with-cypresses", isFavorite: false, comments: [] },
    ];

    saveArtPiecesInfo(infos);

    expect(loadArtPiecesInfo()).toEqual(infos);
  });
});
