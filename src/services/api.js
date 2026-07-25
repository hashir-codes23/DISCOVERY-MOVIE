import { API_KEY, API_URL } from "../utils/constants.js";

const readJsonResponse = async (response) => {
  const text = await response.text();

  if (!text) {
    throw new Error("Empty response from server");
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON response from server");
  }
};

export const searchMovies = async (query, page = 1, signal) => {
  if (!query.trim()) {
    return {
      results: [],
      total_results: 0,
      total_pages: 0,
    };
  }

  if (!API_KEY || !API_URL) {
    throw new Error(
      "Missing TMDB API configuration. Please set VITE_API_KEY and VITE_API_URL in your .env file."
    );
  }

  const url = `${API_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
    query
  )}&page=${page}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `TMDB API Error (${response.status}) ${errorText || ""}`
    );
  }

  return await readJsonResponse(response);
};

export const getMovieDetails = async (movieId, signal) => {
  if (!API_KEY || !API_URL) {
    throw new Error(
      "Missing TMDB API configuration. Please set VITE_API_KEY and VITE_API_URL in your .env file."
    );
  }

  const url = `${API_URL}/movie/${movieId}?api_key=${API_KEY}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `TMDB API Error (${response.status}) ${errorText || ""}`
    );
  }

  return await readJsonResponse(response);
};