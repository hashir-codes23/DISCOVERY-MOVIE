import React from 'react';

export const ErrorMessage = ({ error }) => {
  if (!error) return null;

  return (
    <div className="error-message" role="alert">
      <span className="error-icon">⚠️</span>
      <div className="error-content">
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
      </div>
    </div>
  );
};
