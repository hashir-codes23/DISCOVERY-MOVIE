import React from 'react';

export const EmptyState = ({ searchPerformed }) => {
  return (
    <div className="empty-state">
      <img src="/logo.png" alt="Movie Discovery" className="empty-state-logo" />
      <h2>
        {searchPerformed
          ? "No movies found. Try another search!"
          : "Start searching for movies"}
      </h2>
      <p>
        {searchPerformed
          ? "Try different keywords or check the spelling"
          : "Enter a movie title in the search bar above"}
      </p>
    </div>
  );
};
