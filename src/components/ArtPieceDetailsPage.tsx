import { Link, useParams } from "react-router";
import ArtPieceDetails from "./ArtPieceDetails";
import type { ArtPiece, ArtPieceComment } from "../types";

type ArtPieceDetailsPageProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
  getComments: (slug: string) => ArtPieceComment[];
  onAddComment: (slug: string, text: string) => void;
};

export default function ArtPieceDetailsPage({
  pieces,
  isFavorite,
  onToggleFavorite,
  getComments,
  onAddComment,
}: ArtPieceDetailsPageProps) {
  const { slug } = useParams();
  const piece = pieces.find((artPiece) => artPiece.slug === slug);

  if (!piece) {
    return (
      <div className="message">
        <h2>Art piece not found</h2>
        <p>This artwork isn&apos;t in the collection.</p>
        <Link className="text-link" to="/art-pieces">
          Back to the gallery
        </Link>
      </div>
    );
  }
  return (
    <ArtPieceDetails
      piece={piece}
      isFavorite={isFavorite(piece.slug)}
      onToggleFavorite={() => onToggleFavorite(piece.slug)}
      comments={getComments(piece.slug)}
      onSubmitComment={(text) => onAddComment(piece.slug, text)}
    />
  );
}
