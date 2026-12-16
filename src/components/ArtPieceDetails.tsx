import { Link } from "react-router";
import FavoriteButton from "./FavoriteButton";
import type { ArtPiece } from "../types";

type ArtPieceDetailsProps = {
  piece: ArtPiece;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export default function ArtPieceDetails({
  piece,
  isFavorite,
  onToggleFavorite,
}: ArtPieceDetailsProps) {
  const { name, artist, imageSource, year, genre } = piece;

  return (
    <article className="details">
      <img src={imageSource} alt={`${name} by ${artist}`} />
      <FavoriteButton
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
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
