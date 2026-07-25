const BASE_URL = "https://www.omdbapi.com/";

function getApiKey() {
  const key = process.env.OMDB_API_KEY;
  if (!key) {
    throw new Error(
      "Missing OMDB_API_KEY. Copy .env.local.example to .env.local and add your key."
    );
  }
  return key;
}

// Searches movies by title, returns a normalized array of results.
export async function searchMovies(title, page = 1) {
  const apiKey = getApiKey();
  const url = `${BASE_URL}?apikey=${apiKey}&s=${encodeURIComponent(
    title
  )}&type=movie&page=${page}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to reach OMDb API");
  }

  const data = await res.json();

  if (data.Response === "False") {
    return { movies: [], totalResults: 0, error: data.Error || "No results found" };
  }

  return {
    movies: data.Search,
    totalResults: Number(data.totalResults) || 0,
    error: null,
  };
}

// Fetches full details for a single movie by IMDb id.
export async function getMovieById(id) {
  const apiKey = getApiKey();
  const url = `${BASE_URL}?apikey=${apiKey}&i=${encodeURIComponent(
    id
  )}&plot=full`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to reach OMDb API");
  }

  const data = await res.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found");
  }

  return data;
}
