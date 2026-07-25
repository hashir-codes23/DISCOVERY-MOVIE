import React, { useMemo } from "react";
import { MovieCard } from "./MovieCard.jsx";

export const MovieGrid = ({ movies, loading, error, onOpenDetails, favoriteIds, onToggleFavorite }) => {
  const memoizedMovies = useMemo(() => movies, [movies]);

  if (loading || error || !memoizedMovies?.length) {
    return null;
  }

  return (
    <div className="movie-grid">
      {memoizedMovies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onOpenDetails={onOpenDetails}
          isFavorite={favoriteIds?.has(movie.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};