import { Link } from "react-router";
import ColorPalette from "./ColorPalette";
import CommentForm from "./CommentForm";
import Comments from "./Comments";
import FavoriteButton from "./FavoriteButton";
import { getRoomColor } from "../getRoomColor";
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
      <Link className="back-link" to="/art-pieces">
        Back to the gallery
      </Link>
      <figure
        className="room"
        style={{ backgroundColor: getRoomColor(colors) }}
      >
        <img
          src={imageSource}
          alt={`${name} by ${artist}`}
          width={piece.dimensions?.width}
          height={piece.dimensions?.height}
        />
      </figure>
      <div className="details-body">
        <div className="wall-label">
          <div className="label-heading">
            <h2>{name}</h2>
            <FavoriteButton
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
          <dl className="facts">
            <dt>Artist</dt>
            <dd>{artist}</dd>
            <dt>Year</dt>
            <dd>{year}</dd>
            <dt>Genre</dt>
            <dd>{genre}</dd>
          </dl>
          <ColorPalette colors={colors} />
        </div>
        <div className="discussion">
          <Comments comments={comments} />
          <CommentForm onSubmitComment={onSubmitComment} />
        </div>
      </div>
    </article>
  );
}
