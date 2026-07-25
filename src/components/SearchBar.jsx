import React, { useRef, useEffect } from 'react';

export const SearchBar = ({ value, onChange, onSubmit }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search for movies..."
        value={value}
        onChange={handleChange}
        className="search-input"
        aria-label="Search movies"
      />
      <button type="submit" className="search-button" aria-label="Submit search">
        Search
      </button>
    </form>
  );
};
