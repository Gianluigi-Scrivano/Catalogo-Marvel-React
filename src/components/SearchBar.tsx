// ChangeEvent: descrive un evento quando cambia il contenuto
// FOrmEvent: descrive un evento relativo a un modulo
import type { ChangeEvent, FormEvent } from "react";
// Definisce la struttura delle props inviate dall'App
type SearchBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onReset: () => void;
};

function SearchBar({ search, onSearchChange, onReset }: SearchBarProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (search.trim() === "") {
      alert("Inserisci un titolo da cercare");
      return;
    }
  };
  // Gestione del cambiamento
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <label htmlFor="search">Cerca titolo</label>
      <div className="search-row">
        <input
          id="search"
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Scrivi un titolo..."
        />
        <button type="button" className="reset-button" onClick={onReset}>
          Reset
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
