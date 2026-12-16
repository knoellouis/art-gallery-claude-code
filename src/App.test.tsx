import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { SWRConfig } from "swr";
import App from "./App";
import type { ArtPiece } from "./types";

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

function stubFetch(response: Response | Promise<Response>) {
  const fetchMock = vi.fn().mockReturnValue(Promise.resolve(response));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function renderApp(path: string) {
  render(
    <SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </SWRConfig>
  );
}

describe("App", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the Art Gallery heading", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/");
    expect(
      screen.getByRole("heading", { name: "Art Gallery" })
    ).toBeInTheDocument();
  });

  it("shows the spotlight on /", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    stubFetch(Response.json(artPieces));
    renderApp("/");

    expect(
      await screen.findByRole("img", {
        name: "Wheat Field with Cypresses by Vincent van Gogh",
      })
    ).toBeInTheDocument();
  });

  it("shows the fetched art pieces on /art-pieces", async () => {
    const fetchMock = stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");

    expect(
      await screen.findByRole("heading", { name: "Wheat Field with Cypresses" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      "https://example-apis.vercel.app/api/art"
    );
  });

  it("shows a loading message while the art pieces load", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/art-pieces");

    expect(screen.getByText("Loading art pieces…")).toBeInTheDocument();
  });

  it("shows an error message when loading fails", async () => {
    stubFetch(new Response(null, { status: 500 }));
    renderApp("/art-pieces");

    expect(
      await screen.findByText("Could not load the art pieces.")
    ).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
