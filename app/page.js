import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../lib/omdb";

const DEFAULT_QUERY = "batman";

// SSR: this is an async Server Component. The fetch happens here,
// on the server, BEFORE any HTML is sent to the browser. There is no
// useEffect and no client-side loading flicker for this data — if you
// view-source the response, the movie titles are already present.
export default async function HomePage({ searchParams }) {
  const query = searchParams?.q?.trim() || DEFAULT_QUERY;

  // Throwing here is caught by the nearest error.js boundary, which is
  // how SSR surfaces server-side fetch failures.
  const { movies, error } = await searchMovies(query);

  return (
    <>
      <SearchBar initialValue={query} />

      <h2 className="section-title">Results for &ldquo;{query}&rdquo;</h2>

      {error && (
        <div className="state-block">
          <div className="error-box">
            <strong>No results</strong>
            {error}
          </div>
        </div>
      )}

      {!error && movies.length === 0 && (
        <div className="state-block">No movies found. Try another title.</div>
      )}

      {!error && movies.length > 0 && (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </>
  );
}
