import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
    year: "1889",
    genre: "Post-Impressionism",
  },
  {
    slug: "the-harvesters",
    artist: "Pieter Bruegel the Elder",
    name: "The Harvesters",
    imageSource:
      "https://example-apis.vercel.app/assets/art/the-harvesters.jpg",
    year: "1565",
    genre: "Northern Renaissance",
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

  it("shows the Gallery page after clicking Gallery", async () => {
    const user = userEvent.setup();
    stubFetch(Response.json(artPieces));
    renderApp("/");

    await user.click(screen.getByRole("link", { name: "Gallery" }));

    expect(
      await screen.findByRole("heading", { name: "Wheat Field with Cypresses" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
  });

  it("shows the Spotlight page after clicking Spotlight", async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, "random").mockReturnValue(0);
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");
    await screen.findByRole("list");

    await user.click(screen.getByRole("link", { name: "Spotlight" }));

    expect(
      await screen.findByRole("img", {
        name: "Wheat Field with Cypresses by Vincent van Gogh",
      })
    ).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("shows Page not found on an unknown URL", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/does-not-exist");

    expect(screen.getByText("Page not found")).toBeInTheDocument();
  });

  it("shows the details of the art piece on /art-pieces/:slug", async () => {
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces/the-harvesters");

    expect(
      await screen.findByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
    expect(screen.getByText("Northern Renaissance")).toBeInTheDocument();
  });

  it("shows the details page after clicking an art piece in the gallery", async () => {
    const user = userEvent.setup();
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");

    await user.click(
      await screen.findByRole("heading", { name: "The Harvesters" })
    );

    expect(await screen.findByText("1565")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("shows the gallery after clicking back on the details page", async () => {
    const user = userEvent.setup();
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces/the-harvesters");

    await user.click(
      await screen.findByRole("link", { name: "Back to the gallery" })
    );

    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(screen.queryByText("1565")).not.toBeInTheDocument();
  });

  it("shows Art piece not found for an unknown slug", async () => {
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces/does-not-exist");

    expect(await screen.findByText("Art piece not found")).toBeInTheDocument();
  });

  it.each(["/", "/art-pieces", "/does-not-exist"])(
    "shows the navigation once on every page (%s)",
    (path) => {
      stubFetch(new Promise<Response>(() => {}));
      renderApp(path);

      expect(screen.getAllByRole("navigation")).toHaveLength(1);
    }
  );
});
