import React from 'react';

function Logs({ logs }) {
  const getLogIcon = (type) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'result':
        return '🔍';
      default:
        return 'ℹ';
    }
  };

  const getLogClass = (type) => {
    switch (type) {
      case 'success':
        return 'log-success';
      case 'error':
        return 'log-error';
      case 'warning':
        return 'log-warning';
      case 'result':
        return 'log-result';
      default:
        return 'log-info';
    }
  };

  return (
    <div className="logs-container">
      <h2>Activity Logs</h2>

      {logs.length === 0 ? (
        <div className="no-logs">
          <p>Logs will appear here as the search progresses...</p>
        </div>
      ) : (
        <div className="logs-list">
          {logs.map((log) => (
            <div key={log.id} className={`log-item ${getLogClass(log.type)}`}>
              <div className="log-icon">
                {getLogIcon(log.type)}
              </div>
              <div className="log-content">
                <span className="log-message">{log.message}</span>
                <span className="log-time">{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Logs;
