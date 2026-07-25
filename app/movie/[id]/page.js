import Image from "next/image";
import Link from "next/link";
import { getMovieById } from "../../../lib/omdb";

// SSR: data for this page is fetched directly inside the async Server
// Component using the `id` route param — no useEffect, no client fetch.
// The rendered HTML already contains poster, title, plot, and rating
// by the time it reaches the browser.
export default async function MovieDetailsPage({ params }) {
  const movie = await getMovieById(params.id);
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <>
      <Link href="/" className="back-link">
        ← Back to results
      </Link>

      <div className="details-wrap">
        <div className="details-poster">
          {hasPoster ? (
            <Image
              src={movie.Poster}
              alt={`${movie.Title} poster`}
              fill
              sizes="260px"
            />
          ) : (
            <div className="poster-fallback">No poster available</div>
          )}
        </div>

        <div>
          <h1 className="details-title">{movie.Title}</h1>
          <div className="details-meta">
            <span>{movie.Released !== "N/A" ? movie.Released : movie.Year}</span>
            <span>{movie.Runtime}</span>
            <span>{movie.Genre}</span>
            <span className="rating-badge">★ {movie.imdbRating} / 10</span>
          </div>
          <p className="details-plot">{movie.Plot}</p>
        </div>
      </div>
    </>
  );
}
