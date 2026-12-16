import { fetcher } from "./fetcher";
import type { ArtPiece } from "./types";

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
];

describe("fetcher", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the art pieces from the response", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json(artPieces));
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetcher("/api/art")).resolves.toEqual(artPieces);
    expect(fetchMock).toHaveBeenCalledWith("/api/art");
  });

  it("throws an error when the response is not ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 500 }))
    );

    await expect(fetcher("/api/art")).rejects.toThrow(Error);
  });
});
