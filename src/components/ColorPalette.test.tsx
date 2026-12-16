import { render, screen, within } from "@testing-library/react";
import ColorPalette from "./ColorPalette";

const colors = ["#37412E", "#8D7332", "#838665", "#718F98", "#9DA59E"];

function getSwatches() {
  const palette = screen.getByRole("region", { name: "Color palette" });
  return within(palette).getAllByRole("listitem");
}

describe("ColorPalette", () => {
  it("shows one list item per color", () => {
    render(<ColorPalette colors={colors} />);

    const swatches = getSwatches();
    expect(swatches).toHaveLength(colors.length);
    colors.forEach((color, index) => {
      expect(swatches[index]).toHaveAccessibleName(color);
    });
  });

  it("shows each color as its background color", () => {
    render(<ColorPalette colors={colors} />);

    getSwatches().forEach((swatch, index) => {
      expect(swatch).toHaveStyle({ backgroundColor: colors[index] });
    });
  });
});
