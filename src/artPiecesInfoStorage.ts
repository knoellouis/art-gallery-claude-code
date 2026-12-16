import type { ArtPieceInfo } from "./types";

const STORAGE_KEY = "art-pieces-info";

export function loadArtPiecesInfo(): ArtPieceInfo[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }
  try {
    const infos: ArtPieceInfo[] = JSON.parse(saved);
    return infos;
  } catch {
    return [];
  }
}

export function saveArtPiecesInfo(infos: ArtPieceInfo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(infos));
}
