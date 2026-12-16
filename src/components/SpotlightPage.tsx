import { useState } from "react";
import { getRandomArtPiece } from "../getRandomArtPiece";
import type { ArtPiece } from "../types";

type SpotlightPageProps = {
  pieces: ArtPiece[];
};

export default function SpotlightPage({ pieces }: SpotlightPageProps) {
  const [spotlight] = useState(() => getRandomArtPiece(pieces));

  return (
    <article className="art-piece spotlight">
      <img
        src={spotlight.imageSource}
        alt={`${spotlight.name} by ${spotlight.artist}`}
      />
      <p>{spotlight.artist}</p>
    </article>
  );
}
