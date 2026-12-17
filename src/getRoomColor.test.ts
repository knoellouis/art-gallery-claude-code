import { contrastRatio, getRoomColor, ROOM_INK } from "./getRoomColor";

describe("getRoomColor", () => {
  it("returns the darkest color of the palette", () => {
    expect(
      getRoomColor(["#5C5531", "#C2A457", "#8A7A49", "#A9A68D", "#33331F"])
    ).toBe("#33331F");
  });

  it("darkens a light palette until text reaches 7:1", () => {
    const room = getRoomColor(["#F0E0C0", "#D8D2C4", "#FFFFFF"]);

    expect(room).not.toBe("#D8D2C4");
    expect(contrastRatio(room, ROOM_INK)).toBeGreaterThanOrEqual(7);
  });

  it("falls back to ink for an empty palette", () => {
    expect(getRoomColor([])).toBe("#1C1E21");
  });

  it("keeps a near-black palette color as the room", () => {
    expect(getRoomColor(["#8A7A49", "#050505"])).toBe("#050505");
  });

  it("measures black on white at the maximum 21:1", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 2);
  });
});
