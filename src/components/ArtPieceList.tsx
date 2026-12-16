import { Link } from "react-router";
import ArtPiecePreview from "./ArtPiecePreview";
import FavoriteButton from "./FavoriteButton";
import type { ArtPiece } from "../types";

type ArtPieceListProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
};

export default function ArtPieceList({
  pieces,
  isFavorite,
  onToggleFavorite,
}: ArtPieceListProps) {
  return (
    <ul className="art-list">
      {pieces.map((piece) => (
        <li key={piece.slug}>
          <Link to={`/art-pieces/${piece.slug}`}>
            <ArtPiecePreview
              imageSource={piece.imageSource}
              name={piece.name}
              artist={piece.artist}
              dimensions={piece.dimensions}
            />
          </Link>
          <FavoriteButton
            isFavorite={isFavorite(piece.slug)}
            onToggleFavorite={() => onToggleFavorite(piece.slug)}
          />
        </li>
      ))}
    </ul>
  );
}
