import type { ReactNode } from "react";
import ArtPieceList from "./ArtPieceList";
import type { ArtPiece } from "../types";

type CollectionPageProps = {
  title: string;
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
  emptyState: ReactNode;
};

export default function CollectionPage({
  title,
  pieces,
  isFavorite,
  onToggleFavorite,
  emptyState,
}: CollectionPageProps) {
  const count = pieces.length;

  return (
    <section className="collection" aria-labelledby="collection-heading">
      <header className="page-header">
        <h2 id="collection-heading">{title}</h2>
        {count > 0 && (
          <p className="count">
            {count} {count === 1 ? "artwork" : "artworks"}
          </p>
        )}
      </header>
      {count === 0 && <div className="empty-state">{emptyState}</div>}
      <ArtPieceList
        pieces={pieces}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  );
}
