import React, { useState } from 'react';

function SearchComponent({ onSearch, isSearching, isConnected }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && !isSearching && isConnected) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isConnected ? "Enter your search query..." : "Connecting to search server..."}
            className="search-input"
            disabled={isSearching || !isConnected}
          />
          <button
            type="submit"
            className={`search-button ${isSearching ? 'searching' : ''}`}
            disabled={!query.trim() || isSearching || !isConnected}
          >
            {isSearching ? (
              <span className="searching-text">Searching...</span>
            ) : (
              'Search'
            )}
          </button>
        </div>
      </form>

      {!isConnected && (
        <div className="search-status">
          <div className="spinner"></div>
          <span>Connecting to search server...</span>
        </div>
      )}

      {isSearching && (
        <div className="search-status">
          <div className="spinner"></div>
          <span>Searching the web...</span>
        </div>
      )}
    </div>
  );
}

export default SearchComponent;
