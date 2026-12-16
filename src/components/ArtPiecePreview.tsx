type ArtPiecePreviewProps = {
  imageSource: string;
  name: string;
  artist: string;
};

export default function ArtPiecePreview({
  imageSource,
  name,
  artist,
}: ArtPiecePreviewProps) {
  return (
    <article className="art-piece">
      <img src={imageSource} alt={`${name} by ${artist}`} />
      <h2>{name}</h2>
      <p>{artist}</p>
    </article>
  );
}
