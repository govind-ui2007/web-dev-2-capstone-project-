# Cricket Stats Explorer

A React-based ODI cricket statistics dashboard built as a capstone frontend project.

## Tech Stack

- **Frontend:** React 18 (Vite)
- **State Management:** Redux Toolkit
- **Routing:** React Router v6
- **Charts:** Chart.js + react-chartjs-2
- **API/Data:** Axios + mock data (simulates public sports API)
- **Styling:** CSS Variables + custom CSS Modules

## Features

- Player listing with search, filter (role, country), and sort
- Debounced search input (300ms)
- Pagination (6 players per page)
- Dark / Light mode toggle (persisted via Redux)
- Individual player detail page with radar chart
- Charts page: bar, doughnut, scatter, horizontal bar
- Compare up to 3 players side-by-side
- Lazy loading with React.lazy + Suspense
- Error Boundary for runtime error handling
- Performance: React.memo on PlayerCard, useMemo for derived state
- Fully responsive layout

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Home with summary stats and top lists |
| `/players` | Filterable, paginated player grid |
| `/players/:id` | Individual player detail + radar chart |
| `/charts` | 4 data visualisation charts |
| `/compare` | Side-by-side comparison table |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build & Deploy

```bash
npm run build
```

Deploy the `dist/` folder to **Vercel** or **Netlify**.

### Vercel (recommended)
1. Push project to GitHub
2. Import repo on vercel.com
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy

## Project Structure

```
src/
├── components/
│   ├── ErrorBoundary.jsx   # Class-based error boundary
│   ├── FilterBar.jsx       # Search + filter controls
│   ├── Loader.jsx          # Loading spinner
│   ├── Navbar.jsx          # Navigation + dark mode toggle
│   ├── Pagination.jsx      # Page navigation
│   └── PlayerCard.jsx      # Memoised player card
├── data/
│   └── players.js          # Mock ODI player data
├── hooks/
│   └── useDebounce.js      # Custom debounce hook
├── pages/
│   ├── Home.jsx            # Dashboard home
│   ├── Players.jsx         # Player listing
│   ├── PlayerDetail.jsx    # Single player view
│   ├── Charts.jsx          # Data visualisations
│   └── Compare.jsx         # Player comparison
├── store/
│   ├── store.js            # Redux store config
│   ├── playersSlice.js     # Players state + selectors
│   ├── themeSlice.js       # Dark/light mode
│   └── compareSlice.js     # Compare list state
├── styles/
│   └── index.css           # Global CSS variables + base styles
├── App.jsx                 # Root with routes + lazy loading
└── main.jsx                # Entry point with Redux Provider
```

## Domain

**Sports Analytics** — ODI Cricket Statistics

## API Note

Data is simulated locally (in `src/data/players.js`) to avoid API key requirements. To connect to a live API (e.g. CricAPI, SportRadar), replace the `fetchPlayers` thunk in `playersSlice.js` with an actual `axios.get()` call.
