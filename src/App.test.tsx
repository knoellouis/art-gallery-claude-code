import { cleanup, render, screen, within } from "@testing-library/react";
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

async function findFavoriteButtonInGallery(title: string) {
  const heading = await screen.findByRole("heading", { name: title });
  const item = heading.closest("li");
  if (!item) {
    throw new Error(`No list item for ${title}`);
  }
  return within(item).getByRole("button", { name: "Favorite" });
}

async function markAsFavoriteAndOpenFavorites(
  user: ReturnType<typeof userEvent.setup>,
  title: string
) {
  stubFetch(Response.json(artPieces));
  renderApp("/art-pieces");

  await user.click(await findFavoriteButtonInGallery(title));
  await user.click(screen.getByRole("link", { name: "Favorites" }));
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

  it.each([
    [
      "shows a loading message while the art pieces load",
      "/art-pieces",
      "Loading art pieces…",
    ],
    [
      "shows Page not found on an unknown URL",
      "/does-not-exist",
      "Page not found",
    ],
    [
      "explains on Page not found that the address leads nowhere",
      "/does-not-exist",
      "There is no page at this address.",
    ],
  ])("%s", (_name, path, text) => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp(path);

    expect(screen.getByText(text)).toBeInTheDocument();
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
    expect(
      screen.queryByRole("heading", { name: "Wheat Field with Cypresses" })
    ).not.toBeInTheDocument();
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

  it("marks an art piece as favorite after clicking its favorite button", async () => {
    const user = userEvent.setup();
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");

    await user.click(await findFavoriteButtonInGallery("The Harvesters"));

    expect(await findFavoriteButtonInGallery("The Harvesters")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(
      await findFavoriteButtonInGallery("Wheat Field with Cypresses")
    ).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("removes an art piece from the favorites after clicking its favorite button again", async () => {
    const user = userEvent.setup();
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");

    await user.click(
      await findFavoriteButtonInGallery("Wheat Field with Cypresses")
    );
    await user.click(await findFavoriteButtonInGallery("The Harvesters"));
    await user.click(await findFavoriteButtonInGallery("The Harvesters"));

    expect(await findFavoriteButtonInGallery("The Harvesters")).toHaveAttribute(
      "aria-pressed",
      "false"
    );
    expect(
      await findFavoriteButtonInGallery("Wheat Field with Cypresses")
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("keeps the favorite status on the details page", async () => {
    const user = userEvent.setup();
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");

    await user.click(await findFavoriteButtonInGallery("The Harvesters"));
    await user.click(screen.getByRole("heading", { name: "The Harvesters" }));

    expect(await screen.findByText("1565")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Favorite" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("shows the Favorites page on /favorites", async () => {
    stubFetch(Response.json(artPieces));
    renderApp("/favorites");

    expect(await screen.findByRole("list")).toBeInTheDocument();
    expect(screen.queryByText("Page not found")).not.toBeInTheDocument();
  });

  it("shows the Favorites page after clicking Favorites", async () => {
    const user = userEvent.setup();
    await markAsFavoriteAndOpenFavorites(user, "The Harvesters");

    expect(screen.getByRole("link", { name: "Favorites" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(await screen.findByRole("list")).toBeInTheDocument();
    expect(screen.queryByText("Page not found")).not.toBeInTheDocument();
  });

  it("shows only the favorite art pieces on the Favorites page", async () => {
    const user = userEvent.setup();
    await markAsFavoriteAndOpenFavorites(user, "The Harvesters");

    const items = within(await screen.findByRole("list")).getAllByRole(
      "listitem"
    );
    expect(items).toHaveLength(1);
    expect(
      within(items[0]).getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Wheat Field with Cypresses" })
    ).not.toBeInTheDocument();
  });

  it("shows the image, title and artist of each favorite", async () => {
    const user = userEvent.setup();
    await markAsFavoriteAndOpenFavorites(user, "The Harvesters");

    const item = within(await screen.findByRole("list")).getByRole("listitem");
    expect(
      within(item).getByRole("img", {
        name: "The Harvesters by Pieter Bruegel the Elder",
      })
    ).toBeInTheDocument();
    expect(
      within(item).getByRole("heading", { name: "The Harvesters" })
    ).toBeInTheDocument();
    expect(
      within(item).getByText("Pieter Bruegel the Elder")
    ).toBeInTheDocument();
  });

  it("shows an active favorite button for each favorite", async () => {
    const user = userEvent.setup();
    await markAsFavoriteAndOpenFavorites(user, "The Harvesters");

    const item = within(await screen.findByRole("list")).getByRole("listitem");
    expect(
      within(item).getByRole("button", { name: "Favorite" })
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("shows the color palette on the details page", async () => {
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces/the-harvesters");

    const palette = await screen.findByRole("region", {
      name: "Color palette",
    });
    const swatches = within(palette).getAllByRole("listitem");
    expect(swatches.map((swatch) => swatch.getAttribute("aria-label"))).toEqual(
      artPieces[1].colors
    );
  });

  describe("comments", () => {
    const now = "2026-03-14T09:30:00.000Z";

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ["Date"] });
      vi.setSystemTime(new Date(now));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    async function addComment(
      user: ReturnType<typeof userEvent.setup>,
      text: string
    ) {
      await user.type(
        await screen.findByRole("textbox", { name: "Comment" }),
        text
      );
      await user.click(screen.getByRole("button", { name: "Add comment" }));
    }

    it("adds a comment to the art piece on its details page", async () => {
      const user = userEvent.setup();
      stubFetch(Response.json(artPieces));
      renderApp("/art-pieces/the-harvesters");

      await addComment(user, "Love the golden fields.");

      const section = screen.getByRole("region", { name: "Comments" });
      expect(
        within(section).getByText("Love the golden fields.")
      ).toBeInTheDocument();
      expect(
        within(section).getByText(new Date(now).toLocaleString())
      ).toBeInTheDocument();
    });

    it("adds a comment only to this art piece", async () => {
      const user = userEvent.setup();
      stubFetch(Response.json(artPieces));
      renderApp("/art-pieces/the-harvesters");

      await addComment(user, "Love the golden fields.");
      await user.click(
        screen.getByRole("link", { name: "Back to the gallery" })
      );
      await user.click(
        await screen.findByRole("heading", {
          name: "Wheat Field with Cypresses",
        })
      );

      expect(await screen.findByText("1889")).toBeInTheDocument();
      expect(
        screen.queryByText("Love the golden fields.")
      ).not.toBeInTheDocument();

      await user.click(
        screen.getByRole("link", { name: "Back to the gallery" })
      );
      await user.click(
        await screen.findByRole("heading", { name: "The Harvesters" })
      );

      expect(
        await screen.findByText("Love the golden fields.")
      ).toBeInTheDocument();
    });

    it("keeps comments after a reload", async () => {
      const user = userEvent.setup();
      stubFetch(Response.json(artPieces));
      renderApp("/art-pieces/the-harvesters");
      await addComment(user, "Love the golden fields.");

      cleanup();
      stubFetch(Response.json(artPieces));
      renderApp("/art-pieces/the-harvesters");

      expect(
        await screen.findByText("Love the golden fields.")
      ).toBeInTheDocument();
    });
  });

  describe("saved data", () => {
    it("starts without favorites when nothing is saved", async () => {
      stubFetch(Response.json(artPieces));
      renderApp("/art-pieces");

      expect(
        await screen.findByRole("heading", { name: "The Harvesters" })
      ).toBeInTheDocument();
      for (const button of screen.getAllByRole("button", {
        name: "Favorite",
      })) {
        expect(button).toHaveAttribute("aria-pressed", "false");
      }
    });

    it("keeps favorites after a reload", async () => {
      const user = userEvent.setup();
      stubFetch(Response.json(artPieces));
      renderApp("/art-pieces");
      await user.click(await findFavoriteButtonInGallery("The Harvesters"));

      cleanup();
      stubFetch(Response.json(artPieces));
      renderApp("/favorites");

      expect(
        await findFavoriteButtonInGallery("The Harvesters")
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.queryByRole("heading", { name: "Wheat Field with Cypresses" })
      ).not.toBeInTheDocument();
    });
  });

  it.each(["/", "/art-pieces", "/does-not-exist"])(
    "shows the navigation once on every page (%s)",
    (path) => {
      stubFetch(new Promise<Response>(() => {}));
      renderApp(path);

      expect(screen.getAllByRole("navigation")).toHaveLength(1);
    }
  );

  it("shows the site name and the navigation in the header", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/");

    const header = screen.getByRole("banner");
    expect(
      within(header).getByRole("heading", { name: "Art Gallery" })
    ).toBeInTheDocument();
    expect(within(header).getByRole("navigation")).toBeInTheDocument();
  });

  it("announces loading as a status", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/art-pieces");

    expect(screen.getByRole("status")).toHaveTextContent("Loading art pieces…");
  });

  it("announces a loading error as an alert with a hint", async () => {
    stubFetch(new Response(null, { status: 500 }));
    renderApp("/art-pieces");

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Could not load the art pieces.");
    expect(alert).toHaveTextContent(
      "Check your connection and reload the page."
    );
  });

  it("links to the gallery from Page not found", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/does-not-exist");

    expect(
      screen.getByRole("link", { name: "Go to the gallery" })
    ).toHaveAttribute("href", "/art-pieces");
  });

  it("explains how to add favorites when there are none", async () => {
    stubFetch(Response.json(artPieces));
    renderApp("/favorites");

    expect(await screen.findByText("No favorites yet")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Browse the gallery" })
    ).toHaveAttribute("href", "/art-pieces");
  });

  it("makes Page not found the page heading", () => {
    stubFetch(new Promise<Response>(() => {}));
    renderApp("/does-not-exist");

    expect(
      screen.getByRole("heading", { level: 2, name: "Page not found" })
    ).toBeInTheDocument();
  });

  it("titles the Gallery page and counts its artworks", async () => {
    stubFetch(Response.json(artPieces));
    renderApp("/art-pieces");

    expect(
      await screen.findByRole("heading", { level: 2, name: "Gallery" })
    ).toBeInTheDocument();
    expect(screen.getByText("2 artworks")).toBeInTheDocument();
  });

  it("titles the Favorites page and counts the favorites", async () => {
    const user = userEvent.setup();
    await markAsFavoriteAndOpenFavorites(user, "The Harvesters");

    expect(
      await screen.findByRole("heading", { level: 2, name: "Favorites" })
    ).toBeInTheDocument();
    expect(screen.getByText("1 artwork")).toBeInTheDocument();
  });
});
