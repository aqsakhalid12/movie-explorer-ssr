import Image from "next/image";
import Link from "next/link";

export default function MovieCard({ movie }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <Link
      href={`/movie/${movie.imdbID}`}
      className="movie-card"
      aria-label={`View details for ${movie.Title}`}
    >
      <div className="movie-poster-wrap">
        {hasPoster ? (
          <Image
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
          />
        ) : (
          <div className="poster-fallback">No poster available</div>
        )}
      </div>
      <div className="movie-card-body">
        <p className="movie-card-title">{movie.Title}</p>
        <p className="movie-card-year">{movie.Year}</p>
      </div>
    </Link>
  );
}
