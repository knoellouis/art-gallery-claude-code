import { Route, Routes } from "react-router";
import useSWR from "swr";
import ArtPieceList from "./components/ArtPieceList";
import { fetcher } from "./fetcher";
import type { ArtPiece } from "./types";
import "./styles.css";

const ART_PIECES_URL = "https://example-apis.vercel.app/api/art";

export default function App() {
  const { data: artPieces, error } = useSWR<ArtPiece[]>(
    ART_PIECES_URL,
    fetcher
  );

  let gallery;
  if (error) {
    gallery = <p>Could not load the art pieces.</p>;
  } else if (artPieces) {
    gallery = <ArtPieceList pieces={artPieces} />;
  } else {
    gallery = <p>Loading art pieces…</p>;
  }

  return (
    <main>
      <h1>Art Gallery</h1>
      <Routes>
        <Route path="/art-pieces" element={gallery} />
      </Routes>
    </main>
  );
}
