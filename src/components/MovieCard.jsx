import React from "react";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const MovieCard = ({ movie, onOpenDetails, isFavorite, onToggleFavorite }) => {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  const handleFavoriteClick = () => {
    if (typeof onToggleFavorite === "function") {
      onToggleFavorite(movie);
    }
  };

  return (
    <div className="movie-card">
      <div className="movie-poster-container">
        <img
          src={posterUrl}
          alt={movie.title}
          className="movie-poster"
          loading="lazy"
        />

        <button
          className={`favorite-button ${isFavorite ? "active" : ""}`}
          onClick={handleFavoriteClick}
          aria-label={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>

        <p className="movie-year">
          {movie.release_date
            ? movie.release_date.substring(0, 4)
            : "N/A"}
        </p>

        <p className="movie-rating">
          ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
        </p>

        <button
          className="details-button"
          onClick={() => onOpenDetails(movie)}
        >
          Open Details
        </button>
      </div>
    </div>
  );
};