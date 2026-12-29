
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/";

async function request(endpoint) {
  if (!API_KEY) {
    throw new Error("TMDB API key is missing.");
  }

  const response = await fetch(
    `${BASE_URL}${endpoint}${endpoint.includes("?") ? "&" : "?"}api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status}`);
  }

  return response.json();
}

export const getImage = (path, size = "w500") =>
  path ? `${IMAGE_URL}${size}${path}` : null;

export const getMovies = (category = "trending") => {
  const endpoints = {
    trending: "/trending/movie/week",
    popular: "/movie/popular",
    topRated: "/movie/top_rated",
    upcoming: "/movie/upcoming",
  };

  return request(endpoints[category] || endpoints.trending);
};

export const searchMovies = (query) =>
  request(`/search/movie?query=${encodeURIComponent(query)}`);

export const getMovieDetails = (id) =>
  request(`/movie/${id}`);

export const getMovieCredits = (id) =>
  request(`/movie/${id}/credits`);

export const getMovieVideos = (id) =>
  request(`/movie/${id}/videos`);
