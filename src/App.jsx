import React, { useState } from "react";
import md5 from "blueimp-md5"; 
import Card from "./components/Card";; 

const BASE_URL = "https://gateway.marvel.com/v1/public";

const publicKey = import.meta.env.VITE_MARVEL_PUBLIC_KEY;
const privateKey = import.meta.env.VITE_MARVEL_PRIVATE_KEY;

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      const ts = Date.now().toString();
      const hash = md5(ts + privateKey + publicKey);

      const url = `${BASE_URL}/characters?nameStartsWith=${encodeURIComponent(
        query
      )}&ts=${ts}&apikey=${publicKey}&hash=${hash}`;

      const res = await fetch(url);
      const json = await res.json();

      if (json.code && json.code !== 200) {
        setError(json.status || "API error");
        setResults([]);
      } else {
        setResults(json.data.results || []);
      }
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <header className="header">
        <h1>Marvel Character Search</h1>
        <form onSubmit={search} className="search-form">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search characters (e.g. Spider)"
            aria-label="Search characters"
          />
          <button type="submit">Search</button>
        </form>
      </header>

      <main className="main">
        {loading && <p className="muted">Loading…</p>}
        {error && <p className="error">Error: {error}</p>}
        {!loading && results.length === 0 && !error && (
          <p className="muted">No results yet — try searching.</p>
        )}

        <div className="grid">
          {results.map((c) => (
            <Card key={c.id} character={c} />
          ))}
        </div>
      </main>

  
       
      
    </div>
  );
}
