import React, { useState, useEffect } from 'react';
import SearchComponent from './components/SearchComponent';
import ResultsList from './components/ResultsList';
import Logs from './components/Logs';
import './App.css';

function App() {
  const [results, setResults] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [ws, setWs] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Initialize WebSocket connection
    const websocket = new WebSocket('ws://localhost:8080');

    websocket.onopen = () => {
      addLog('Connected to search server', 'success');
      setIsConnected(true);
    };

    websocket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case 'status':
          addLog(data.message, 'info');
          setIsSearching(true);
          break;
        case 'result':
          setResults(prev => [...prev, data]);
          addLog(`Found: ${data.title}`, 'result');
          break;
        case 'complete':
          addLog(`Search completed. Total results: ${data.totalResults}`, 'success');
          setIsSearching(false);
          break;
        case 'error':
          addLog(data.message, 'error');
          setIsSearching(false);
          break;
        default:
          break;
      }
    };

    websocket.onclose = () => {
      addLog('Disconnected from search server', 'warning');
      setIsConnected(false);
    };

    websocket.onerror = (error) => {
      addLog('WebSocket error: ' + error.message, 'error');
      setIsConnected(false);
    };

    setWs(websocket);

    return () => {
      websocket.close();
    };
  }, []);

  const addLog = (message, type = 'info') => {
    const logEntry = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    };
    setLogs(prev => [logEntry, ...prev]);
  };

  const handleSearch = (query) => {
    if (!isConnected) {
      addLog('Not connected to search server', 'error');
      return;
    }

    // Clear previous results
    setResults([]);
    setLogs([]);

    // Send search query
    ws.send(JSON.stringify({
      type: 'search',
      query: query
    }));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Real-time Web Scraper</h1>
        <p>Powered by SerpAPI</p>
      </header>

      <main className="App-main">
        <SearchComponent
          onSearch={handleSearch}
          isSearching={isSearching}
          isConnected={isConnected}
        />

        <div className="content-container">
          <ResultsList results={results} />
          <Logs logs={logs} />
        </div>
      </main>
    </div>
  );
}

export default App;
