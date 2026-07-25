import React, { useState } from 'react';
import { MovieCard } from './MovieCard.jsx';
import { suggestedMovies } from '../data/suggestedMovies.js';

export const SuggestedMovies = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % suggestedMovies.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + suggestedMovies.length) % suggestedMovies.length);
  };

  return (
    <div className="suggested-section">
      <h3>✨ Featured Movies</h3>
      
      {/* Banner Carousel */}
      <div className="featured-banner-container">
        <div 
          className="featured-banner"
          style={{
            backgroundImage: `linear-gradient(135deg, ${suggestedMovies[currentSlide].Color}dd 0%, ${suggestedMovies[currentSlide].Color}55 50%, ${suggestedMovies[currentSlide].Color}22 100%)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="banner-overlay">
            <h2>{suggestedMovies[currentSlide].title}</h2>
            <p>{suggestedMovies[currentSlide].release_date ? suggestedMovies[currentSlide].release_date.slice(0, 4) : 'N/A'}</p>
          </div>
        </div>

        {/* Banner Navigation */}
        <button className="banner-nav-btn prev" onClick={prevSlide} aria-label="Previous movie">
          ❮
        </button>
        <button className="banner-nav-btn next" onClick={nextSlide} aria-label="Next movie">
          ❯
        </button>

        {/* Dots Indicator */}
        <div className="banner-dots">
          {suggestedMovies.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Movie Grid Below */}
      <h3 style={{ marginTop: '2rem' }}>More Suggestions</h3>
      <div className="movie-grid">
        {suggestedMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};
