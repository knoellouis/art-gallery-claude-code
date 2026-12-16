import { Link } from "react-router";
import ArtPiecePreview from "./ArtPiecePreview";
import type { ArtPiece } from "../types";

type ArtPieceListProps = {
  pieces: ArtPiece[];
};

export default function ArtPieceList({ pieces }: ArtPieceListProps) {
  return (
    <ul className="art-list">
      {pieces.map((piece) => (
        <li key={piece.slug}>
          <Link to={`/art-pieces/${piece.slug}`}>
            <ArtPiecePreview
              imageSource={piece.imageSource}
              name={piece.name}
              artist={piece.artist}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
