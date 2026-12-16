import type { ArtPieceDimensions } from "../types";

type ArtPiecePreviewProps = {
  imageSource: string;
  name: string;
  artist: string;
  dimensions?: ArtPieceDimensions;
};

export default function ArtPiecePreview({
  imageSource,
  name,
  artist,
  dimensions,
}: ArtPiecePreviewProps) {
  return (
    <article className="art-piece">
      <div className="frame">
        <img
          src={imageSource}
          alt={`${name} by ${artist}`}
          width={dimensions?.width}
          height={dimensions?.height}
          loading="lazy"
        />
      </div>
      <div className="tile-label">
        <h3>{name}</h3>
        <p>{artist}</p>
      </div>
    </article>
  );
}
