import type { ArtPiece } from "./types";

export function getRandomArtPiece(
  pieces: ArtPiece[],
  random: () => number = Math.random
): ArtPiece {
  return pieces[Math.floor(random() * pieces.length)];
}
