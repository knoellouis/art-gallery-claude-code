import { Link } from "react-router";
import type { ArtPiece } from "../types";

type ArtPieceDetailsProps = {
  piece: ArtPiece;
};

export default function ArtPieceDetails({ piece }: ArtPieceDetailsProps) {
  const { name, artist, imageSource, year, genre } = piece;

  return (
    <article className="details">
      <img src={imageSource} alt={`${name} by ${artist}`} />
      <h2>{name}</h2>
      <dl>
        <dt>Artist</dt>
        <dd>{artist}</dd>
        <dt>Year</dt>
        <dd>{year}</dd>
        <dt>Genre</dt>
        <dd>{genre}</dd>
      </dl>
      <Link to="/art-pieces">Back to the gallery</Link>
    </article>
  );
}
