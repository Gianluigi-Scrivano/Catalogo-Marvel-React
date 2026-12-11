import type { KeyboardEvent } from "react";

export type Film = {
  id: number;
  title: string;
  year: number;
  poster: string;
};
// Riceve dati di un film, comunica all'App quale Film è selezionato
type FilmCardProps = {
  film: Film;
  selected: boolean;
  onSelect: (film: Film) => void;
};

const placeholderPoster =
  "https://placehold.co/600x900/171a1f/ffffff?text=Marvel+Film";

function FilmCard({ film, selected, onSelect }: FilmCardProps) {
  const poster = film.poster || placeholderPoster;

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(film);
    }
  };

  return (
    <article
      className={selected ? "film-card selected" : "film-card"}
      onClick={() => onSelect(film)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <img src={poster} alt={film.title} />
      <div className="film-info">
        <h2>{film.title}</h2>
        <p>{film.year}</p>
      </div>
    </article>
  );
}

export default FilmCard;
