// Server Component: a plain GET form. Submitting it navigates to
// /?q=<term>, which re-runs the Server Component on the server with
// the new search params — no client-side state or useEffect involved.
export default function SearchBar({ initialValue = "" }) {
  return (
    <form className="search-form" action="/" method="GET" role="search">
      <input
        type="text"
        name="q"
        className="search-input"
        placeholder="Search movies by title…"
        defaultValue={initialValue}
        aria-label="Search movies by title"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}
