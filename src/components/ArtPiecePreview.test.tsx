import { render, screen } from "@testing-library/react";
import ArtPiecePreview from "./ArtPiecePreview";

const imageSource =
  "https://example-apis.vercel.app/assets/art/wheat-field-with-cypresses.jpg";

function renderPreview() {
  render(
    <ArtPiecePreview
      imageSource={imageSource}
      name="Wheat Field with Cypresses"
      artist="Vincent van Gogh"
    />
  );
}

describe("ArtPiecePreview", () => {
  it("shows the title as a heading", () => {
    renderPreview();
    expect(
      screen.getByRole("heading", { name: "Wheat Field with Cypresses" })
    ).toBeInTheDocument();
  });

  it("shows the image with the title and artist as alt text", () => {
    renderPreview();
    expect(
      screen.getByRole("img", {
        name: "Wheat Field with Cypresses by Vincent van Gogh",
      })
    ).toHaveAttribute("src", imageSource);
  });

  it("shows the artist's name", () => {
    renderPreview();
    expect(screen.getByText("Vincent van Gogh")).toBeInTheDocument();
  });

  it("sets width and height from the dimensions", () => {
    render(
      <ArtPiecePreview
        imageSource={imageSource}
        name="Wheat Field with Cypresses"
        artist="Vincent van Gogh"
        dimensions={{ width: 1920, height: 1528 }}
      />
    );

    const image = screen.getByRole("img", {
      name: "Wheat Field with Cypresses by Vincent van Gogh",
    });
    expect(image).toHaveAttribute("width", "1920");
    expect(image).toHaveAttribute("height", "1528");
  });

  it("loads the image lazily", () => {
    renderPreview();
    expect(
      screen.getByRole("img", {
        name: "Wheat Field with Cypresses by Vincent van Gogh",
      })
    ).toHaveAttribute("loading", "lazy");
  });
});
