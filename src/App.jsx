import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { SearchBar } from './components/SearchBar.jsx';
import { MovieGrid } from './components/MovieGrid.jsx';
import { Spinner } from './components/Spinner.jsx';
import { ErrorMessage } from './components/ErrorMessage.jsx';
import { EmptyState } from './components/EmptyState.jsx';
import { SuggestedMovies } from './components/SuggestedMovies.jsx';
import { ThemeToggle } from './components/ThemeToggle.jsx';
import { MovieDetailsModal } from './components/MovieDetailsModal.jsx';
import { useDebounce } from './hooks/useDebounce.js';
import { useFetch } from './hooks/useFetch.js';
import { searchMovies } from './services/api.js';
import { suggestedMovies } from './data/suggestedMovies.js';
import { FAVORITES_STORAGE_KEY } from './utils/constants.js';
import './styles/app.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [viewMode, setViewMode] = useState('search');
  const debouncedQuery = useDebounce(searchQuery);
  const cacheRef = useRef(new Map());

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
      setFavorites(storedFavorites ? JSON.parse(storedFavorites) : []);
    } catch {
      setFavorites([]);
    }
  }, []);

  const saveFavorites = (updatedFavorites) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updatedFavorites));
  };

  const handleToggleFavorite = (movie) => {
    setFavorites((prevFavorites) => {
      const isAlreadyFavorite = prevFavorites.some((fav) => fav.id === movie.id);
      const updatedFavorites = isAlreadyFavorite
        ? prevFavorites.filter((fav) => fav.id !== movie.id)
        : [...prevFavorites, movie];
      saveFavorites(updatedFavorites);
      return updatedFavorites;
    });
  };

  const favoriteIds = useMemo(
    () => new Set(favorites.map((favorite) => favorite.id)),
    [favorites]
  );

  const fetchMovies = useCallback(
    (signal) => {
      const cacheKey = `${debouncedQuery}_${currentPage}`;

      const cachedData = cacheRef.current.get(cacheKey);
      if (cachedData) {
        return Promise.resolve(cachedData);
      }

      return searchMovies(debouncedQuery, currentPage, signal).then(data => {
        if (data && Array.isArray(data.results)) {
          cacheRef.current.set(cacheKey, data);
        }
        return data;
      });
    },
    [debouncedQuery, currentPage]
  );

  const { data, loading, error } = useFetch(
    debouncedQuery ? fetchMovies : null,
    [debouncedQuery, currentPage]
  );

  const movies = data?.results || [];
  const totalResults = parseInt(data?.total_results || '0');
  const totalPages = Math.ceil(totalResults / 10);
  const searchPerformed = debouncedQuery.trim().length > 0;

  // Filter suggested movies based on search query
  const filteredSuggestedMovies = useMemo(() => {
    if (!searchPerformed) return [];
    return suggestedMovies.filter(movie =>
      movie.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      (movie.release_date || '').includes(debouncedQuery)
    );
  }, [debouncedQuery, searchPerformed]);

  // Merge suggested movies with API results (remove duplicates)
  const mergedMovies = useMemo(() => {
    if (!searchPerformed) return movies;

    const existingIds = new Set(movies.map(m => m.id));
    const uniqueSuggested = filteredSuggestedMovies.filter(
      m => !existingIds.has(m.id)
    );

    return [...uniqueSuggested, ...movies];
  }, [movies, filteredSuggestedMovies, searchPerformed]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleOpenDetails = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseDetails = () => {
    setSelectedMovie(null);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <img src="/logo.png" alt="Movie Discovery Logo" className="app-logo" />
            <h1 className="app-title">Movie Discovery</h1>
          </div>
          <div className="header-actions">
            <button className="home-button" onClick={() => {
              setSearchQuery('');
              setCurrentPage(1);
              setSelectedMovie(null);
              setViewMode('search');
            }}>
              Home
            </button>
            <button
              className={`favorites-button ${viewMode === 'favorites' ? 'active' : ''}`}
              onClick={() => {
                setViewMode('favorites');
                setSelectedMovie(null);
              }}
            >
              Favorites
              <span className="favorites-count">{favorites.length}</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="app-main">
        <SearchBar
          value={searchQuery}
          onChange={handleSearch}
          onSubmit={handleSearch}
        />

        {loading && <Spinner />}
        {error && <ErrorMessage error={error} />}
        {viewMode === 'favorites' ? (
          <>
            <div className="favorites-header">
              <h2>Your Favorite Movies</h2>
              <p>{favorites.length === 0 ? 'No favorites yet. Tap the heart on a movie to add it.' : `You have ${favorites.length} favorite movie${favorites.length === 1 ? '' : 's'}.`}</p>
            </div>
            {favorites.length === 0 ? (
              <div className="favorites-empty">
                <p>No favorite movies found.</p>
                <p>Use the search bar or browse suggestions to add favorites.</p>
              </div>
            ) : (
              <MovieGrid
                movies={favorites}
                loading={false}
                error={null}
                onOpenDetails={handleOpenDetails}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            )}
          </>
        ) : (
          <>
            {!loading && !error && mergedMovies.length === 0 && (
              <>
                <EmptyState searchPerformed={searchPerformed} />
                <SuggestedMovies />
              </>
            )}
            {!loading && !error && mergedMovies.length > 0 && (
              <>
                {searchPerformed && filteredSuggestedMovies.length > 0 && (
                  <div className="search-match-info">
                    <p>✨ Found {filteredSuggestedMovies.length} featured movie{filteredSuggestedMovies.length !== 1 ? 's' : ''} matching your search!</p>
                  </div>
                )}
                {movies.length > 0 && (
                  <div className="results-info">
                    <p>Found {totalResults} movie{totalResults === 1 ? '' : 's'}</p>
                    <p>Page {currentPage} of {totalPages}</p>
                  </div>
                )}
                <MovieGrid
                  movies={mergedMovies}
                  loading={false}
                  error={null}
                  onOpenDetails={handleOpenDetails}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />

                {totalPages > 1 && (
                  <div className="pagination">
                    <button
                      onClick={handlePrevPage}
                      disabled={currentPage === 1}
                      className="pagination-button"
                      aria-label="Previous page"
                    >
                      ← Previous
                    </button>

                    <span className="page-indicator">
                      {currentPage} / {totalPages}
                    </span>

                    <button
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages}
                      className="pagination-button"
                      aria-label="Next page"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      {selectedMovie && (
        <MovieDetailsModal movie={selectedMovie} onClose={handleCloseDetails} />
      )}

      <footer className="app-footer">
        <p>DISCOVERY APP : POWERED BY MUHAMMAD HASHIR</p>
      </footer>
    </div>
  );
}

export default App;
