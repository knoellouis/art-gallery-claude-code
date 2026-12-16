import { useState } from "react";
import FavoriteButton from "./FavoriteButton";
import { getRandomArtPiece } from "../getRandomArtPiece";
import type { ArtPiece } from "../types";

type SpotlightPageProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
};

export default function SpotlightPage({
  pieces,
  isFavorite,
  onToggleFavorite,
}: SpotlightPageProps) {
  const [spotlight] = useState(() => getRandomArtPiece(pieces));

  return (
    <article className="art-piece spotlight">
      <img
        src={spotlight.imageSource}
        alt={`${spotlight.name} by ${spotlight.artist}`}
      />
      <p>{spotlight.artist}</p>
      <FavoriteButton
        isFavorite={isFavorite(spotlight.slug)}
        onToggleFavorite={() => onToggleFavorite(spotlight.slug)}
      />
    </article>
  );
}
