# Real-time Web Scraper

A modern web scraper that uses SerpAPI to perform real-time Google SERP searches with a beautiful React frontend displaying results with icons.

## Features

- **Real-time Search**: Results appear instantly as they're found using WebSocket connections
- **Secure API Key Management**: API key stays on the backend, never exposed to the browser
- **Beautiful UI**: Modern React interface with smooth animations and responsive design
- **Live Logs**: Real-time activity logging showing search progress
- **Favicon Display**: Automatic favicon extraction and display for each result
- **Click-to-Open**: Direct links to search results

## Architecture

### Backend
- **Node.js + Express**: REST API server
- **WebSocket Server**: Real-time communication with frontend
- **Serper API Integration**: Google search results via Serper API
- **Favicon Extraction**: Automatic favicon fetching for results

### Frontend
- **React 18**: Modern React application
- **WebSocket Client**: Real-time connection to backend
- **Responsive Design**: Works on desktop and mobile
- **Real-time Updates**: Results and logs update instantly

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install root dependencies (backend)
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Configure API Key

1. **Get SerpAPI Key:**
   - Go to [SerpAPI](https://serpapi.com/)
   - Sign up for a free account
   - Get your API key from the dashboard

2. Create a `.env` file in the root directory:
```bash
SERPAPI_KEY=your_serpapi_key_here
PORT=3001
```

### 3. Start the Application

```bash
# Start both backend and frontend
npm run install-all  # Installs all dependencies
npm run dev          # Starts backend server
npm run frontend     # Starts React frontend (in another terminal)
```

Or run them separately:

```bash
# Terminal 1: Backend
npm run dev

# Terminal 2: Frontend
npm run frontend
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **WebSocket**: ws://localhost:8080

## Usage

1. Open the application in your browser
2. Enter your search query in the input field
3. Click "Search" or press Enter
4. Watch results appear in real-time with icons
5. View activity logs on the right panel
6. Click on any result to open it in a new tab

## API Endpoints

### Backend API
- `GET /health` - Health check endpoint
- `WebSocket ws://localhost:8080` - Real-time search endpoint

### WebSocket Messages

**Client → Server:**
```json
{
  "type": "search",
  "query": "your search query"
}
```

**Server → Client:**
```json
// Status updates
{
  "type": "status",
  "message": "Searching for: query",
  "timestamp": "2024-01-01T00:00:00.000Z"
}

// Search results
{
  "type": "result",
  "id": 1,
  "title": "Result Title",
  "link": "https://example.com",
  "snippet": "Result description...",
  "favicon": "https://example.com/favicon.ico",
  "position": 1,
  "timestamp": "2024-01-01T00:00:00.000Z"
}

// Completion
{
  "type": "complete",
  "totalResults": 10,
  "timestamp": "2024-01-01T00:00:00.000Z"
}

// Errors
{
  "type": "error",
  "message": "Error message",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Development

### Project Structure
```
web-scraper/
├── backend/
│   ├── server.js          # Express + WebSocket server
│   └── ...
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main app component
│   │   └── ...
│   └── public/
├── package.json           # Root dependencies
└── README.md
```

### Technologies Used

- **Backend**: Node.js, Express, WebSocket (ws), Axios, dotenv
- **Frontend**: React 18, CSS3, WebSocket API
- **APIs**: [SerpAPI](https://serpapi.com/) - Google SERP API

## Security Notes

- API keys are stored server-side only
- No sensitive data is transmitted to the frontend
- CORS is enabled for development
- WebSocket connections are validated

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.
