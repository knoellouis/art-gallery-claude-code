/** Text color used inside the room (the details page backdrop). */
export const ROOM_INK = "#F2F3F1";
const FALLBACK_ROOM = "#1C1E21";
const MIN_CONTRAST = 7;

function toChannels(hex: string) {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((index) =>
    Number.parseInt(value.slice(index, index + 2), 16)
  );
}

function toHex(channels: number[]) {
  return `#${channels
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

function luminance(hex: string) {
  const [red, green, blue] = toChannels(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG 2 contrast ratio between two hex colors. */
export function contrastRatio(first: string, second: string) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a
  );
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * The backdrop for an art piece: the darkest color of its palette,
 * darkened until ROOM_INK text on it reaches 7:1.
 */
export function getRoomColor(colors: string[]) {
  if (colors.length === 0) {
    return FALLBACK_ROOM;
  }
  let room = colors.reduce(
    (darkest, color) =>
      luminance(color) < luminance(darkest) ? color : darkest,
    colors[0]
  );
  while (contrastRatio(room, ROOM_INK) < MIN_CONTRAST) {
    room = toHex(toChannels(room).map((channel) => channel * 0.9));
  }
  return room;
}
