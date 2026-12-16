import { useParams } from "react-router";
import ArtPieceDetails from "./ArtPieceDetails";
import type { ArtPiece } from "../types";

type ArtPieceDetailsPageProps = {
  pieces: ArtPiece[];
};

export default function ArtPieceDetailsPage({
  pieces,
}: ArtPieceDetailsPageProps) {
  const { slug } = useParams();
  const piece = pieces.find((artPiece) => artPiece.slug === slug);

  if (!piece) {
    return <p>Art piece not found</p>;
  }
  return <ArtPieceDetails piece={piece} />;
}
