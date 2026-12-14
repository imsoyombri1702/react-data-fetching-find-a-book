import { useEffect, useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const searchTerm = query.trim();

    if (searchTerm.length < 3) {
      setBooks([]);
      setError("");
      return;
    }

    let active = true;

    async function searchBooks() {
      setError("");

      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}`,
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error?.message || `Book search failed (${response.status})`,
          );
        }

        if (active) {
          setBooks(
            (data.docs ?? []).filter((book) => book.title),
          );
          setError("");
        }
      } catch (searchError) {
        if (active) {
          setBooks([]);
          setError(searchError.message || "Unable to search for books.");
        }
      }
    }

    searchBooks();

    return () => {
      active = false;
    };
  }, [query]);

  return (
    <main>
      <h1>Find a Book</h1>
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search books"
      />
      {error && <p role="alert">{error}</p>}
      <ul>
        {books.map((book) => (
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </main>
  );
  
}



export default App;
