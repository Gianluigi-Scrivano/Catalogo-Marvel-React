type Film = {
  id: number;
  title: string;
  year: number;
  poster: string;
};

type FilmDetailsProps = {
  film: Film | null;
};

const placeholderPoster =
  "https://placehold.co/600x900/171a1f/ffffff?text=Marvel+Film";
// Controlla se Film è Null
function FilmDetails({ film }: FilmDetailsProps) {
  if (!film) {
    return null;
  }

  const poster = film.poster || placeholderPoster;

  return (
    <section className="status-box film-details">
      <img src={poster} alt={film.title} />
      <div className="film-details-copy">
        <h2>{film.title}</h2>
        <p>Anno di uscita: {film.year}</p>
      </div>
    </section>
  );
}

export default FilmDetails;
