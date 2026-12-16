export type ArtPiece = {
  slug: string;
  artist: string;
  name: string;
  imageSource: string;
  year: string;
  genre: string;
  colors: string[];
  dimensions?: ArtPieceDimensions;
};

export type ArtPieceDimensions = {
  width: number;
  height: number;
};

export type ArtPieceComment = {
  text: string;
  date: string;
};

export type ArtPieceInfo = {
  slug: string;
  isFavorite: boolean;
  comments: ArtPieceComment[];
};
