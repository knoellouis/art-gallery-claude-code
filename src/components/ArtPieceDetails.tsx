import { Link } from "react-router";
import ColorPalette from "./ColorPalette";
import CommentForm from "./CommentForm";
import Comments from "./Comments";
import FavoriteButton from "./FavoriteButton";
import type { ArtPiece, ArtPieceComment } from "../types";

type ArtPieceDetailsProps = {
  piece: ArtPiece;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  comments: ArtPieceComment[];
  onSubmitComment: (text: string) => void;
};

export default function ArtPieceDetails({
  piece,
  isFavorite,
  onToggleFavorite,
  comments,
  onSubmitComment,
}: ArtPieceDetailsProps) {
  const { name, artist, imageSource, year, genre, colors } = piece;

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
      <ColorPalette colors={colors} />
      <Comments comments={comments} />
      <CommentForm onSubmitComment={onSubmitComment} />
      <Link to="/art-pieces">Back to the gallery</Link>
    </article>
  );
}
