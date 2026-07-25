import React, { useEffect, useState } from 'react';
import { getMovieDetails } from '../services/api.js';
import { Spinner } from './Spinner.jsx';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export const MovieDetailsModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movie?.id) return;

    const abortController = new AbortController();
    let isMounted = true;

    const loadDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(movie.id, abortController.signal);
        if (isMounted) {
          setDetails(data);
        }
      } catch (err) {
        if (isMounted && err.name !== 'AbortError') {
          setError(err.message || 'Failed to load movie details');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDetails();

    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, [movie?.id]);

  if (!movie) return null;

  const posterUrl = details?.poster_path
    ? `${IMAGE_BASE_URL}${details.poster_path}`
    : movie.poster_path
      ? `${IMAGE_BASE_URL}${movie.poster_path}`
      : 'https://via.placeholder.com/500x750?text=No+Image';

  const releaseYear = details?.release_date || movie.release_date || 'N/A';
  const genres = details?.genres?.map((genre) => genre.name).join(', ') || 'N/A';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="details-modal" onClick={(event) => event.stopPropagation()}>
        <button className="details-close-button" onClick={onClose} aria-label="Close details">
          ×
        </button>

        {loading && <Spinner />}

        {error && !loading && (
          <div className="error-message" role="alert">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && details && (
          <div className="details-content">
            <img src={posterUrl} alt={details.title || movie.title} className="details-poster" />
            <div className="details-info">
              <h3>{details.title || movie.title}</h3>
              <p><strong>Overview:</strong> {details.overview || 'No overview available.'}</p>
              <p><strong>Release Date:</strong> {releaseYear.slice(0, 4)}</p>
              <p><strong>Runtime:</strong> {details.runtime ? `${details.runtime} min` : 'N/A'}</p>
              <p><strong>Genres:</strong> {genres}</p>
              <p><strong>Rating:</strong> {details.vote_average ? details.vote_average.toFixed(1) : 'N/A'}</p>
              <p><strong>Popularity:</strong> {details.popularity ? details.popularity.toFixed(1) : 'N/A'}</p>
              <p><strong>Vote Count:</strong> {details.vote_count || 'N/A'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
