const express = require('express');
const WebSocket = require('ws');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// WebSocket server
const wss = new WebSocket.Server({
  port: 8080,
  perMessageDeflate: false,
  handleProtocols: (protocols, request) => {
    return protocols[0] || '';
  },
  verifyClient: (info, callback) => {
    // Allow connections from localhost and common development origins
    const origin = info.origin;
    const allowedOrigins = [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:3001',
      'http://127.0.0.1:3001'
    ];

    if (!origin || allowedOrigins.includes(origin) || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
      callback(true);
    } else {
      console.log('WebSocket connection rejected from origin:', origin);
      callback(false, 403, 'Forbidden');
    }
  }
});

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', async (message) => {
    try {
      const data = JSON.parse(message.toString());
      console.log('Received search query:', data.query);

      if (data.type === 'search') {
        await performSearch(ws, data.query);
      }
    } catch (error) {
      console.error('Error processing message:', error);
      ws.send(JSON.stringify({
        type: 'error',
        message: 'Invalid message format'
      }));
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

async function performSearch(ws, query) {
  try {
    const apiKey = process.env.SERPAPI_KEY;

    if (!apiKey) {
      ws.send(JSON.stringify({
        type: 'error',
        message: 'SerpAPI key not configured'
      }));
      return;
    }

    // Send initial status
    ws.send(JSON.stringify({
      type: 'status',
      message: `Searching for: ${query}`,
      timestamp: new Date().toISOString()
    }));

    // Make request to SerpAPI
    const response = await axios.get('https://serpapi.com/search', {
      params: {
        q: query,
        api_key: apiKey
      }
    });

    const organicResults = response.data.organic_results || [];

    // Stream results one by one with delay for real-time effect
    for (let i = 0; i < organicResults.length; i++) {
      const result = organicResults[i];

      // Extract favicon from domain
      const favicon = await getFavicon(result.link);

      const searchResult = {
        type: 'result',
        id: i + 1,
        title: result.title,
        link: result.link,
        snippet: result.snippet,
        favicon: favicon,
        position: result.position || i + 1,
        timestamp: new Date().toISOString()
      };

      ws.send(JSON.stringify(searchResult));

      // Small delay between results for better UX
      await new Promise(resolve => setTimeout(resolve, 200));
    }

    // Send completion status
    ws.send(JSON.stringify({
      type: 'complete',
      totalResults: organicResults.length,
      timestamp: new Date().toISOString()
    }));

  } catch (error) {
    console.error('Search error:', error);
    ws.send(JSON.stringify({
      type: 'error',
      message: 'Search failed: ' + (error.response?.data?.error || error.message),
      timestamp: new Date().toISOString()
    }));
  }
}

async function getFavicon(url) {
  try {
    // Extract domain from URL
    const domain = new URL(url).hostname;

    // Try to get favicon from common locations
    const faviconUrls = [
      `https://${domain}/favicon.ico`,
      `https://www.${domain}/favicon.ico`,
      `https://${domain}/favicon.png`,
      `https://www.${domain}/favicon.png`
    ];

    // Return the first favicon URL (we'll handle loading in frontend)
    return faviconUrls[0];
  } catch (error) {
    // Return a default icon if URL parsing fails
    return 'https://via.placeholder.com/16x16?text=?';
  }
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', websocketPort: 8080 });
});

// Start HTTP server
app.listen(PORT, () => {
  console.log(`HTTP server running on port ${PORT}`);
  console.log(`WebSocket server running on port 8080`);
});
