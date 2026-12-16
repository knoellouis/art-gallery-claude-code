import { useState, type ReactNode } from "react";
import { Route, Routes } from "react-router";
import useSWR from "swr";
import ArtPieceDetailsPage from "./components/ArtPieceDetailsPage";
import ArtPieceList from "./components/ArtPieceList";
import Navigation from "./components/Navigation";
import SpotlightPage from "./components/SpotlightPage";
import { fetcher } from "./fetcher";
import type { ArtPiece, ArtPieceInfo } from "./types";
import "./styles.css";

const ART_PIECES_URL = "https://example-apis.vercel.app/api/art";

export default function App() {
  const { data: artPieces, error } = useSWR<ArtPiece[]>(
    ART_PIECES_URL,
    fetcher
  );
  const [artPiecesInfo, setArtPiecesInfo] = useState<ArtPieceInfo[]>([]);

  function isFavorite(slug: string) {
    return artPiecesInfo.some((info) => info.slug === slug && info.isFavorite);
  }

  function toggleFavorite(slug: string) {
    setArtPiecesInfo((infos) => {
      if (!infos.some((info) => info.slug === slug)) {
        return [...infos, { slug, isFavorite: true }];
      }
      return infos.map((info) =>
        info.slug === slug ? { ...info, isFavorite: !info.isFavorite } : info
      );
    });
  }

  function renderWithArtPieces(page: (pieces: ArtPiece[]) => ReactNode) {
    if (error) {
      return <p>Could not load the art pieces.</p>;
    }
    if (!artPieces) {
      return <p>Loading art pieces…</p>;
    }
    return page(artPieces);
  }

  return (
    <>
      <main>
        <h1>Art Gallery</h1>
        <Routes>
          <Route
            path="/"
            element={renderWithArtPieces((pieces) => (
              <SpotlightPage
                pieces={pieces}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          />
          <Route
            path="/art-pieces"
            element={renderWithArtPieces((pieces) => (
              <ArtPieceList
                pieces={pieces}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          />
          <Route
            path="/art-pieces/:slug"
            element={renderWithArtPieces((pieces) => (
              <ArtPieceDetailsPage
                pieces={pieces}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          />
          <Route
            path="/favorites"
            element={renderWithArtPieces((pieces) => (
              <ArtPieceList
                pieces={pieces.filter((piece) => isFavorite(piece.slug))}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          />
          <Route path="*" element={<p>Page not found</p>} />
        </Routes>
      </main>
      <Navigation />
    </>
  );
}
