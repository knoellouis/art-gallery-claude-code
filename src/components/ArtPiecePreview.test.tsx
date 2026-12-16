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
});
