import { useState } from "react";
import { Link } from "react-router";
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
  const { slug, name, artist, year, imageSource, dimensions } = spotlight;

  return (
    <article className="spotlight">
      <div className="spotlight-art">
        <img
          src={imageSource}
          alt={`${name} by ${artist}`}
          width={dimensions?.width}
          height={dimensions?.height}
          fetchPriority="high"
        />
      </div>
      <div className="wall-label">
        <div className="label-heading">
          <h2>{name}</h2>
          <FavoriteButton
            isFavorite={isFavorite(slug)}
            onToggleFavorite={() => onToggleFavorite(slug)}
          />
        </div>
        <p className="artist">{artist}</p>
        <p className="year">{year}</p>
        <Link className="text-link" to={`/art-pieces/${slug}`}>
          View details
        </Link>
      </div>
    </article>
  );
}
