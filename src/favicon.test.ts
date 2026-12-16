import indexHtml from "../index.html?raw";

// Read the icon files as text, the way Vite serves them from public/.
// import.meta.glob returns an empty object for a missing file, so a
// missing icon fails an assertion instead of breaking the import.
const publicFiles = import.meta.glob<string>("../public/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});

function parseSvg(path: string) {
  const source = publicFiles[path];
  expect(source, `${path} exists`).toBeDefined();
  return new DOMParser().parseFromString(source, "image/svg+xml");
}

// Every icon file in public/. Without eager, the glob only lists the paths
// and loads nothing, so binary files (ICO, PNG) are fine here.
const publicIconPaths = Object.keys(
  import.meta.glob("../public/*.{svg,ico,png}")
);

function expectInPublic(href: string) {
  expect(publicIconPaths, `${href} exists in public/`).toContain(
    `../public${href}`
  );
}

// Elements from DOMParser have no window, which jest-dom's matchers need,
// so the tests compare the href value directly.
function findHeadLinkHref(selector: string) {
  const head = new DOMParser().parseFromString(indexHtml, "text/html").head;
  return head.querySelector(selector)?.getAttribute("href");
}

describe("favicon", () => {
  it("paints the icon as a room with a light frame and an accent painting", () => {
    const svg = parseSvg("../public/favicon.svg").documentElement;

    expect(svg.getAttribute("viewBox")).toBe("0 0 32 32");
    const fills = [...svg.querySelectorAll("[fill]")].map((shape) =>
      shape.getAttribute("fill")?.toUpperCase()
    );
    expect(fills).toEqual(["#1C1E21", "#F2F3F1", "#A3243A"]);
  });

  it("links the SVG favicon with an ICO fallback", () => {
    expect(findHeadLinkHref('link[rel="icon"][type="image/svg+xml"]')).toBe(
      "/favicon.svg"
    );
    expect(findHeadLinkHref('link[rel="icon"][sizes="32x32"]')).toBe(
      "/favicon.ico"
    );
    expectInPublic("/favicon.svg");
    expectInPublic("/favicon.ico");
  });

  it("links an Apple touch icon", () => {
    expect(findHeadLinkHref('link[rel="apple-touch-icon"]')).toBe(
      "/apple-touch-icon.png"
    );
    expectInPublic("/apple-touch-icon.png");
  });
});
