import { useEffect, useState, type ReactNode } from "react";
import { Link, Route, Routes } from "react-router";
import useSWR from "swr";
import ArtPieceDetailsPage from "./components/ArtPieceDetailsPage";
import CollectionPage from "./components/CollectionPage";
import Navigation from "./components/Navigation";
import SpotlightPage from "./components/SpotlightPage";
import { loadArtPiecesInfo, saveArtPiecesInfo } from "./artPiecesInfoStorage";
import { fetcher } from "./fetcher";
import type { ArtPiece, ArtPieceInfo } from "./types";
import "./styles.css";

const ART_PIECES_URL = "https://example-apis.vercel.app/api/art";

export default function App() {
  const { data: artPieces, error } = useSWR<ArtPiece[]>(
    ART_PIECES_URL,
    fetcher
  );
  const [artPiecesInfo, setArtPiecesInfo] =
    useState<ArtPieceInfo[]>(loadArtPiecesInfo);

  useEffect(() => {
    saveArtPiecesInfo(artPiecesInfo);
  }, [artPiecesInfo]);

  function isFavorite(slug: string) {
    return artPiecesInfo.some((info) => info.slug === slug && info.isFavorite);
  }

  function getComments(slug: string) {
    return artPiecesInfo.find((info) => info.slug === slug)?.comments ?? [];
  }

  function updateInfo(
    slug: string,
    change: (info: ArtPieceInfo) => ArtPieceInfo
  ) {
    setArtPiecesInfo((infos) => {
      if (!infos.some((info) => info.slug === slug)) {
        return [...infos, change({ slug, isFavorite: false, comments: [] })];
      }
      return infos.map((info) => (info.slug === slug ? change(info) : info));
    });
  }

  function toggleFavorite(slug: string) {
    updateInfo(slug, (info) => ({ ...info, isFavorite: !info.isFavorite }));
  }

  function addComment(slug: string, text: string) {
    const comment = { text, date: new Date().toISOString() };
    updateInfo(slug, (info) => ({
      ...info,
      comments: [...info.comments, comment],
    }));
  }

  function renderWithArtPieces(page: (pieces: ArtPiece[]) => ReactNode) {
    if (error) {
      return (
        <div className="message" role="alert">
          <p>Could not load the art pieces.</p>
          <p>Check your connection and reload the page.</p>
        </div>
      );
    }
    if (!artPieces) {
      return (
        <p className="message" role="status">
          Loading art pieces…
        </p>
      );
    }
    return page(artPieces);
  }

  return (
    <>
      <header className="site-header">
        <h1>Art Gallery</h1>
        <Navigation />
      </header>
      <main>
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
              <CollectionPage
                title="Gallery"
                pieces={pieces}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                emptyState={<p>The gallery has no artworks right now.</p>}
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
                getComments={getComments}
                onAddComment={addComment}
              />
            ))}
          />
          <Route
            path="/favorites"
            element={renderWithArtPieces((pieces) => (
              <CollectionPage
                title="Favorites"
                pieces={pieces.filter((piece) => isFavorite(piece.slug))}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                emptyState={
                  <>
                    <p className="empty-title">No favorites yet</p>
                    <p>Tap the heart on any artwork to keep it here.</p>
                    <Link className="text-link" to="/art-pieces">
                      Browse the gallery
                    </Link>
                  </>
                }
              />
            ))}
          />
          <Route
            path="*"
            element={
              <div className="message">
                <h2>Page not found</h2>
                <p>There is no page at this address.</p>
                <Link className="text-link" to="/art-pieces">
                  Go to the gallery
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}
