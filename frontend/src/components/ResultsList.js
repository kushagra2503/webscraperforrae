import React from 'react';

function ResultsList({ results }) {
  const handleResultClick = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="results-container">
      <h2>Search Results ({results.length})</h2>

      {results.length === 0 ? (
        <div className="no-results">
          <p>No results yet. Start a search to see results appear here in real-time!</p>
        </div>
      ) : (
        <div className="results-list">
          {results.map((result) => (
            <div
              key={result.id}
              className="result-item"
              onClick={() => handleResultClick(result.link)}
            >
              <div className="result-header">
                <div className="result-icon">
                  <img
                    src={result.favicon}
                    alt=""
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iOCIgY3k9IjgiIHI9IjgiIGZpbGw9IiNFNUU1RTUiLz4KPHBhdGggZD0iTTggMTJBMCAwIDAgMCA4IDE2QTQgNCAwIDAgMCA0IDEyQTQgNCAwIDAgMCA4IDh2LTRhMiAyIDAgMCAxIDQgMFoiIGZpbGw9IiM5Q0E0QUYiLz4KPC9zdmc+';
                    }}
                  />
                </div>
                <div className="result-title">
                  <h3>{result.title}</h3>
                  <span className="result-url">{result.link}</span>
                </div>
                <div className="result-position">
                  #{result.position}
                </div>
              </div>

              <div className="result-snippet">
                <p>{result.snippet}</p>
              </div>

              <div className="result-timestamp">
                Found at {new Date(result.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResultsList;
