import { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import FilmCard, { type Film } from "./components/FilmCard";
import FilmDetails from "./components/FilmDetails";
// Definisce la struttura dati dall'API
type FilmApi = {
  id: number;
  title: string;
  release_date: string;
  cover_url?: string;
};
// Definisce la struttura della risposta ricevuta dall'API
type ApiResponse = {
  data?: FilmApi[];
};

function App() {
  const [search, setSearch] = useState("");
  const [films, setFilms] = useState<Film[]>([]);
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Funzione asincrona recupera Film
    const fetchFilms = async () => {
      try {
        const response = await fetch(
          "https://mcuapi.up.railway.app/api/v1/movies?limit=100",
        );

        if (!response.ok) {
          throw new Error("Impossibile recuperare i film in questo momento.");
        }
        // Converte la risposta ricevuta dal server
        const result: ApiResponse = await response.json();
        // Prende l'array dei film
        const apiFilms = result.data ?? [];
        // Trasforma i dati ricevuti nel formato Film
        const mappedFilms: Film[] = apiFilms.map((film) => ({
          id: film.id,
          title: film.title,
          year: Number(film.release_date?.slice(0, 4) ?? "0"),
          poster: film.cover_url ?? "",
        }));
        // Salva i film trasformati con map
        setFilms(mappedFilms);
        // Intercetta eventuali errori
      } catch (err) {
        // Salva il mex Errore in Error
        setError(
          err instanceof Error ? err.message : "Si è verificato un errore.",
        );
        // Finito il caricamento imposta Loading su False
      } finally {
        setLoading(false);
      }
    };
    // Avvia la funzione recupero Film Api
    fetchFilms();
  }, []);
  // Filtra la lista Film
  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(search.toLowerCase()),
  );
  // Gestisce la selezione del Film
  const handleSelectFilm = (film: Film) => {
    setSelectedFilm(film);
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <p className="tag">Marvel Universe</p>
          <h1>Catalogo film</h1>
        </div>

        <SearchBar
          search={search}
          onSearchChange={setSearch}
          onReset={() => {
            setSearch("");
          }}
        />
      </header>

      <main className="film-grid">
        {loading ? (
          <div className="status-box loading-state">
            <h2>Caricamento dei film...</h2>
            <p>Sto recuperando i dati dall'API pubblica.</p>
          </div>
        ) : error ? (
          <div className="status-box error-state">
            <h2>Errore nel recupero dei film</h2>
            <p>{error}</p>
          </div>
        ) : filteredFilms.length > 0 ? (
          filteredFilms.map((film) => (
            <FilmCard
              key={film.id}
              film={film}
              selected={selectedFilm?.id === film.id}
              onSelect={handleSelectFilm}
            />
          ))
        ) : (
          <div className="status-box empty-state">
            <h2>Nessun film trovato</h2>
            <p>Prova a cercare un titolo diverso.</p>
          </div>
        )}
      </main>

      {selectedFilm ? <FilmDetails film={selectedFilm} /> : null}
    </div>
  );
}

export default App;
