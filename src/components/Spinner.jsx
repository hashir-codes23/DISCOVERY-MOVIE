import React from 'react';

export const Spinner = () => {
  return (
    <div className="spinner-container" aria-busy="true" aria-label="Loading">
      <div className="spinner"></div>
      <p>Loading movies...</p>
    </div>
  );
};
