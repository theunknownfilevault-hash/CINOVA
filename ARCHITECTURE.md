CINOVA — Application Architecture

Overview

CINOVA is a React-based movie discovery application powered by the TMDB API.

The application uses a component-based structure and retrieves movie information through HTTP requests.

Technology Stack

- React — User interface
- Vite — Development server and build tool
- JavaScript — Application logic
- CSS — Styling
- TMDB API — Movie metadata and imagery
- Local Storage — Watchlist persistence

Application Structure

CINOVA/
├── public/
│   ├── favicon.svg
│   └── .gitkeep
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md

Data Flow

1. The application requests movie information from TMDB.
2. TMDB returns movie metadata.
3. React manages application state.
4. Movie information is displayed through the interface.
5. Watchlist selections are stored in browser Local Storage.

Future Architecture Improvements

- Separate reusable UI components.
- Dedicated API service module.
- Improved error handling.
- Persistent user accounts.
- Private watch-party infrastructure.

Project Status

This architecture describes the current recreated project structure and its intended future development. Planned improvements are not yet implemented.
