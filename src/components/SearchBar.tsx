import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  const clearInput = () => {
    setInput('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar" role="search">
      <div className="search-icon-wrapper">
        <FiSearch size={18} />
      </div>
      <input
        id="movie-search-input"
        type="text"
        placeholder="Search movies, series, episodes..."
        value={input}
        onChange={handleChange}
        className="search-input"
        autoComplete="off"
        spellCheck={false}
      />
      {input && (
        <button
          type="button"
          className="clear-btn"
          onClick={clearInput}
          aria-label="Clear search"
        >
          <FiX size={16} />
        </button>
      )}
      <button type="submit" className="search-btn" id="search-submit-btn">
        Search
      </button>
    </form>
  );
};
