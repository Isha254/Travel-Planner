# My Adventure

A production-grade travel planning application built with React 19. Plan trips, explore destinations, track budgets, monitor weather, and manage favorites — all in a beautiful, responsive SaaS-style interface.

> **B.Tech Major Project** — frontend-only app with LocalStorage persistence and rich mock data (no backend required).

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 + Vite 8 |
| Routing | React Router DOM v7 |
| State | Redux Toolkit |
| UI | Material UI v9 |
| Animation | Framer Motion |
| Charts | Recharts |
| Forms | React Hook Form |
| Dates | Day.js |
| Icons | React Icons + MUI Icons |
| Storage | LocalStorage (no backend) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd travel-planner
npm install
npm run dev
```

The app runs at [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page — hero, destinations, testimonials |
| `/dashboard` | Overview — trips, weather, budget, charts |
| `/planner` | Create or edit a trip |
| `/trips` | My trips (upcoming / completed / cancelled) |
| `/trip/:id` | Trip details |
| `/destination/:id` | Destination details |
| `/budget` | Budget planner with expense CRUD |
| `/weather` | Weather forecasts for 10 cities |
| `/favorites` | Saved destinations |
| `/settings` | Profile, preferences, reset data |

## Features

- **Landing** — hero search, popular destinations, trending trips, newsletter
- **Dashboard** — welcome banner, quick actions, weather/budget/calendar cards, expense charts
- **Trip Planner** — full CRUD with React Hook Form, status tabs, toast feedback
- **Budget** — set total budget, track expenses, pie/bar charts, search & filter
- **Weather** — current conditions, 7-day forecast, city switcher
- **Favorites** — save/remove destinations, search, country filter, sort
- **Settings** — profile edit, light/dark theme, currency & language, reset to defaults
- **Persistence** — all data stored in LocalStorage, auto-seeded on first visit

## Architecture Notes

- **No backend** — all data comes from `src/mock/` and persists via `localStorageService`
- **Redux hydration** — store loads from LocalStorage on app boot via `hydrateStore`
- **Currency formatting** — respects currency/language from Settings (`CurrencySync`)
- **Auth** — simulated (`isAuthenticated: true`); no login screen
- **Weather** — mock data for 10 destinations; refresh re-reads from storage

## Project Structure

```
src/
├── components/      # UI by domain (common, landing, dashboard, trips, budget, weather, favorites, settings)
├── layouts/         # LandingLayout, MainLayout
├── pages/           # Route-level page components
├── redux/           # Store, slices, thunks, selectors
├── services/        # LocalStorage + data services
├── mock/            # Seed data (destinations, trips, expenses, weather, etc.)
├── hooks/           # useDebounce, useThemeMode, useMediaQuery
├── context/         # Theme, layout, toast providers
├── routes/          # App routes, animated outlet, scroll-to-top
└── styles/          # Design tokens, MUI theme, animations
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## License

MIT — Built for B.Tech Major Project.
