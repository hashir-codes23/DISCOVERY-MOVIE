export const API_KEY = import.meta.env.VITE_API_KEY;
export const API_URL = import.meta.env.VITE_API_URL || "https://api.themoviedb.org/3";

export const DEBOUNCE_DELAY = 500;
export const MOVIES_PER_PAGE = 10;
export const CACHE_EXPIRY_TIME = 60 * 60 * 1000;
export const THEME_STORAGE_KEY = "movie_app_theme";
export const FAVORITES_STORAGE_KEY = "movie_app_favorites";