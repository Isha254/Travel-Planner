# My Adventure — Travel Planner

**Complete project documentation: architecture, features, data model, and functionality.**

> A production-grade, frontend-only travel planning SaaS application built as a **B.Tech Major Project**.  
> All data is stored in the browser via **LocalStorage** with rich mock seed data — **no backend required**.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Getting Started](#3-getting-started)
4. [Application Bootstrap Flow](#4-application-bootstrap-flow)
5. [Routes & Pages](#5-routes--pages)
6. [Feature Breakdown](#6-feature-breakdown)
7. [State Management (Redux)](#7-state-management-redux)
8. [LocalStorage & Persistence](#8-localstorage--persistence)
9. [Mock Data Summary](#9-mock-data-summary)
10. [Services Layer](#10-services-layer)
11. [UI / UX Systems](#11-ui--ux-systems)
12. [Project Structure](#12-project-structure)
13. [Data Flow Examples](#13-data-flow-examples)
14. [Limitations](#14-limitations)
15. [Scripts Reference](#15-scripts-reference)

---

## 1. Project Overview

| Item | Details |
|------|---------|
| **Project Name** | My Adventure (`travel-planner`) |
| **Type** | Single Page Application (SPA) |
| **Purpose** | Plan trips, explore destinations, track budgets, monitor weather, and manage favorites |
| **Architecture** | React 19 + Vite 8, client-side only |
| **Data Source** | `src/mock/` seed data + `localStorage` persistence |
| **Authentication** | Simulated (`isAuthenticated: true` by default; no login screen) |
| **Default User** | Isha — Ahmedabad, India (configurable in Settings) |
| **Default Currency** | INR (₹) — configurable in Settings |

---

## 2. Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **UI Framework** | React 19 | Component-based UI |
| **Build Tool** | Vite 8 | Dev server & production bundling |
| **Routing** | React Router DOM v7 | Client-side navigation |
| **State Management** | Redux Toolkit + React-Redux | Global app state |
| **UI Library** | Material UI v9 + Emotion | Components & styling |
| **Animation** | Framer Motion | Page transitions, micro-interactions |
| **Charts** | Recharts | Pie & bar charts for expenses |
| **Forms** | React Hook Form | Trip & expense forms with validation |
| **Dates** | Day.js | Date formatting & calendar logic |
| **Icons** | MUI Icons + React Icons | UI iconography |
| **Linting** | Oxlint | Fast JavaScript/JSX linting |
| **Storage** | Browser LocalStorage | Data persistence (no database) |

**Path alias:** `@/` maps to `src/` (configured in `vite.config.js` and `jsconfig.json`).

---

## 3. Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation & Development

```bash
cd travel-planner
npm install
npm run dev
```

The app runs at **http://localhost:5173**

### Production Build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 4. Application Bootstrap Flow

```
main.jsx
  └── App.jsx
        ├── Redux Provider (store)
        ├── StoreProvider → hydrates from LocalStorage on first load
        ├── AppThemeProvider → MUI theme + CSS variables (light/dark)
        ├── CurrencySync → syncs INR/USD formatting from settings
        ├── ToastProvider → global toast notifications
        └── BrowserRouter
              ├── LayoutProvider → sidebar mobile/desktop state
              ├── ScrollToTop → scroll + document title on route change
              └── AppRoutes → all pages
```

### First Visit Sequence

1. `StoreProvider` dispatches `hydrateStore`
2. `localStorageService.initialize()` seeds any missing keys from mock data
3. Redux loads: user, trips, destinations, weather, budget, expenses, favorites, settings
4. App renders after hydration (shows a loader until complete)

---

## 5. Routes & Pages

| Route | Page Component | Access | Description |
|-------|----------------|--------|-------------|
| `/` | `LandingPage` | Public | Marketing homepage |
| `/dashboard` | `DashboardPage` | Protected | Main overview hub |
| `/planner` | `TripPlannerPage` | Protected | Create a new trip |
| `/planner?edit=:id` | `TripPlannerPage` | Protected | Edit an existing trip |
| `/trips` | `MyTripsPage` | Protected | Trip list with status tabs |
| `/trip/:id` | `TripDetailsPage` | Protected | Single trip detail view |
| `/destination/:id` | `DestinationDetailsPage` | Protected | Destination deep-dive |
| `/budget` | `BudgetPlannerPage` | Protected | Budget & expense management |
| `/weather` | `WeatherPage` | Protected | Weather for 10 cities |
| `/favorites` | `FavoritesPage` | Protected | Saved destinations |
| `/settings` | `SettingsPage` | Protected | Profile & app preferences |
| `*` | `NotFoundPage` | Public | 404 page |

### Layouts

| Layout | Used For | Contains |
|--------|----------|----------|
| **LandingLayout** | Public landing page | Navbar (landing variant), content, footer |
| **MainLayout** | All app pages | Sidebar, navbar (app variant), animated content area |

### Route Protection

- `ProtectedRoute` checks `user.isAuthenticated` from Redux
- Defaults to `true` — no login screen; redirects to `/` only if explicitly set to `false`

---

## 6. Feature Breakdown

### 6.1 Landing Page (`/`)

| Feature | Description |
|---------|-------------|
| **Hero Section** | Search bar, travel stats, CTA to dashboard |
| **Popular Destinations** | Grid of top 6 destinations (search-aware), favorite button |
| **Trending Trips** | Preview of upcoming trips |
| **Testimonials** | Traveler reviews carousel |
| **Newsletter** | Email subscribe form (client-side only) |
| **Anchor Navigation** | `#destinations`, `#about`, `#contact` with smooth scroll |
| **Hero Search** | Finds destinations by name/country/city → navigates to destination detail |

---

### 6.2 Dashboard (`/dashboard`)

Central hub with interactive widgets:

| Section | Functionality |
|---------|---------------|
| **Welcome Banner** | Time-based greeting, trip/country stats, animated orbs, "Plan Next Trip" CTA |
| **KPI Strip** | Clickable cards: upcoming trips, budget remaining, favorites count, countries visited |
| **Quick Actions** | Horizontal scroll rail: Plan Trip, My Trips, Budget, Weather, Favorites |
| **Weather Widget** | Current city conditions with link to full weather page |
| **Budget Widget** | Progress bar, spent/remaining amounts |
| **Travel Calendar** | Month navigation, trip day highlights, click day to see trip details |
| **Upcoming Trips** | Horizontal carousel of next trips |
| **Spending Insights** | Pie chart + bar chart by expense category |
| **Favorite Places** | Horizontal scroll strip of saved destinations |

---

### 6.3 Trip Planner (`/planner`)

| Feature | Description |
|---------|-------------|
| **Create Trip** | Full form via React Hook Form |
| **Edit Trip** | Via query param `?edit=trip_id` |
| **Form Fields** | Title, destination, dates, travelers, budget, transport, hotel, activities, notes |
| **Destination Picker** | Dropdown from stored destinations |
| **On Save** | Toast notification + redirect to trip details page |

---

### 6.4 My Trips (`/trips`)

| Feature | Description |
|---------|-------------|
| **Status Tabs** | Upcoming / Completed / Cancelled (with counts) |
| **Trip Cards** | Image or placeholder, status chip, dates, budget, transport |
| **Edit** | Navigate to `/planner?edit=id` |
| **Delete** | Confirmation dialog before removal |
| **Empty States** | Contextual message per tab with CTA to plan a trip |

**Trip statuses:** `upcoming`, `completed`, `cancelled`

---

### 6.5 Trip Details (`/trip/:id`)

| Feature | Description |
|---------|-------------|
| **Full Trip Info** | Dates, duration, travelers, transport, hotel, notes |
| **Budget Summary** | Total budget, spent, remaining |
| **Activities List** | Planned activities for the trip |
| **Status Chip** | Color-coded by trip status |
| **Edit Button** | Opens trip planner in edit mode |
| **Delete Button** | Confirmation dialog, then redirect to `/trips` |

---

### 6.6 Destination Details (`/destination/:id`)

| Feature | Description |
|---------|-------------|
| **Image Gallery** | Multiple destination photos |
| **Header** | Name, rating, location, best season, price |
| **About Section** | Full destination description |
| **Things To Do** | Activity list |
| **Hotels & Restaurants** | Recommendations |
| **Map Placeholder** | Coordinates display (no live Google Maps) |
| **Nearby Attractions** | Other destinations in same country |
| **Reviews** | User reviews with ratings |
| **Sidebar** | Weather, pricing, favorite toggle |
| **Favorite Toggle** | Add/remove from favorites via Redux |

---

### 6.7 Budget Planner (`/budget`)

| Feature | Description |
|---------|-------------|
| **Set Total Budget** | Dialog to configure budget limit |
| **Expense CRUD** | Create, edit, delete expenses |
| **Categories** | Food, Hotel, Travel, Shopping, Others |
| **Filters** | Search by text, filter by category, sort by date/amount |
| **Budget Overview** | Total, spent, remaining, progress bar, over-budget warning |
| **Charts** | Pie chart and bar chart by category |
| **Expense List** | Card-based list with edit/delete actions |

---

### 6.8 Weather (`/weather`)

| Feature | Description |
|---------|-------------|
| **10 Cities** | Mock weather data linked to destinations |
| **Current Conditions** | Temperature, description, humidity, wind |
| **7-Day Forecast** | Daily forecast row |
| **City Selector** | Dropdown to switch active city |
| **City Grid** | Visual grid of all available cities |
| **Refresh** | Re-reads weather data from storage (simulated refresh) |

---

### 6.9 Favorites (`/favorites`)

| Feature | Description |
|---------|-------------|
| **Saved Destinations Grid** | Card layout with images |
| **Search** | Debounced text search (name, country, city, season) |
| **Country Filter** | Filter by country |
| **Sort Options** | Saved date, name, rating, price |
| **Stats Bar** | Total favorites, countries, average rating |
| **Remove Favorite** | Confirmation dialog |
| **Add Favorites** | From landing page, destination page, or dashboard |

---

### 6.10 Settings (`/settings`)

| Section | Functionality |
|---------|---------------|
| **Profile Form** | Edit name, email, phone, location, bio |
| **Preferences Panel** | Light/dark theme, notifications toggle, currency, language |
| **Account Info** | Member since, trips completed, countries visited |
| **Danger Zone** | Reset all app data to mock defaults (irreversible) |

**Supported currencies:** INR (default), USD, EUR, GBP (via `formatCurrency` utility)

---

## 7. State Management (Redux)

### Store Structure

```javascript
{
  trips:     { trips[], loading, error },
  budget:    { total, expenses[], loading, error },
  favorites: { places[], loading, error },
  weather:   { data[], activeCity, loading, error },
  user:      { profile, isAuthenticated, hydrated, loading, error },
  theme:     { mode, notifications, currency, language }
}
```

### Redux Slices

| Slice | File | Responsibility |
|-------|------|----------------|
| `trips` | `tripSlice.js` | Trip list and CRUD state |
| `budget` | `budgetSlice.js` | Budget total and expenses |
| `favorites` | `favoriteSlice.js` | Saved destination places |
| `weather` | `weatherSlice.js` | Weather data and active city |
| `user` | `userSlice.js` | User profile and auth flag |
| `theme` | `themeSlice.js` | Theme mode and app preferences |

### Async Thunks

| Domain | Thunks |
|--------|--------|
| **App** | `hydrateStore`, `resetAppData` |
| **Trips** | `fetchTrips`, `createTrip`, `updateTripById`, `deleteTripById` |
| **Budget** | `setBudgetTotal`, `createExpense`, `updateExpenseById`, `deleteExpenseById` |
| **Favorites** | `addFavoritePlace`, `removeFavoritePlace` |
| **Weather** | `fetchWeatherData`, `setActiveWeather` |
| **User** | `fetchUserProfile`, `updateUserProfile` |
| **Theme** | `saveSettings`, `toggleMode`, `setMode` |

### Selectors (Derived Data)

| Selector | Returns |
|----------|---------|
| `selectUpcomingTrips` | Trips with status `upcoming` |
| `selectCompletedTrips` | Trips with status `completed` |
| `selectCancelledTrips` | Trips with status `cancelled` |
| `selectTotalBudget` | Budget limit |
| `selectTotalSpent` | Sum of all expenses |
| `selectRemainingBudget` | Budget minus spent |
| `selectExpensesByCategory` | Expenses grouped for charts |
| `selectAllFavorites` | All saved places |
| `selectCurrentWeather` | Active city weather |
| `selectWeatherForecast` | 7-day forecast for active city |
| `selectThemeMode` | `light` or `dark` |
| `selectUserProfile` | User profile object |

### Persistence Strategy

- **Thunks** write to LocalStorage on every create/update/delete
- **`persistMiddleware`** auto-saves theme settings on Redux actions
- **`hydrateStore`** loads all data from LocalStorage on app boot

---

## 8. LocalStorage & Persistence

### Storage Keys

| Key | Data Stored |
|-----|-------------|
| `travel_user` | User profile object |
| `travel_destinations` | Array of 20 destinations |
| `travel_trips` | Array of 15 trips |
| `travel_weather` | Array of 10 weather records |
| `travel_budget` | `{ total: number }` |
| `travel_expenses` | Array of expense objects |
| `travel_favorites` | Array of favorite place objects |
| `travel_settings` | Theme, currency, language, notifications |

### Seeding Behavior

- `seedIfMissing(key, data)` — only writes if key does not exist
- **Never overwrites** existing user data on subsequent visits
- **Reset** (Settings → Danger Zone) clears all keys and re-seeds from mock defaults

---

## 9. Mock Data Summary

| Dataset | Count | Location | Notes |
|---------|-------|----------|-------|
| **Destinations** | 20 | `src/mock/destinations.js` | Images, ratings, activities, hotels, reviews, coordinates |
| **Trips** | 15 | `src/mock/trips.js` | Linked to destinations; mixed statuses |
| **Favorites** | 20 | `src/mock/favorites.js` | First 20 destinations as favorites |
| **Weather** | 10 | `src/mock/weather.js` | Current + 7-day forecast per city |
| **Expenses** | Generated | `src/mock/expenses.js` | Multiple categories |
| **Testimonials** | 6+ | `src/mock/testimonials.js` | Landing page reviews |
| **User Profile** | 1 | `src/mock/user.js` | Default: Isha, Ahmedabad |
| **Budget** | ₹15,000 | `src/mock/user.js` | Configurable in app |
| **Settings** | Defaults | `src/mock/user.js` | Light theme, INR, English |

### Destination Data Fields

Each destination includes: `id`, `name`, `city`, `country`, `description`, `images[]`, `rating`, `price`, `temperature`, `bestSeason`, `latitude`, `longitude`, `activities[]`, `hotels[]`, `restaurants[]`, `reviews[]`

### Trip Data Fields

Each trip includes: `id`, `title`, `destinationId`, `destination`, `country`, `startDate`, `endDate`, `travelers`, `budget`, `spent`, `status`, `transportation`, `hotel`, `notes`, `activities[]`, `image`, `createdAt`

### Expense Categories

| ID | Label | Color |
|----|-------|-------|
| `food` | Food | Orange |
| `hotel` | Hotel | Indigo |
| `travel` | Travel | Cyan |
| `shopping` | Shopping | Pink |
| `others` | Others | Slate |

---

## 10. Services Layer

| Service | File | Responsibility |
|---------|------|----------------|
| `localStorageService` | `localStorageService.js` | Initialize, read, write, reset all storage keys |
| `tripService` | `tripService.js` | Get/save trips from storage |
| `destinationService` | `destinationService.js` | Get destinations, search, nearby attractions |
| `weatherService` | `weatherService.js` | Get weather data (mock; API placeholder for future) |

All services read/write through `localStorageService` — no HTTP calls for core features.

---

## 11. UI / UX Systems

### Design System (`src/styles/`)

| File | Purpose |
|------|---------|
| `tokens.js` | Colors, gradients, shadows, radii, typography tokens |
| `theme.js` | MUI theme factory for light/dark modes |
| `mixins.js` | Glass card, gradient button, card hover styles |
| `animations.js` | Framer Motion variants (fade, slide, stagger, page) |
| `global.css` | Utility classes (glass-card, gradient-text, mesh-bg) |
| `index.css` | CSS custom properties for both themes |

### Reusable UI Components (`src/components/ui/`)

| Component | Purpose |
|-----------|---------|
| `GlassCard` | Glassmorphism card with optional hover lift |
| `GradientButton` | Primary/accent gradient CTA button |
| `GradientHeading` | Heading with gradient text effect |
| `ThemeToggle` | Light/dark mode switch with tooltip |
| `CardImage` | Image with placeholder fallback for missing/broken images |
| `PageMotion` | Page-level enter animation wrapper |
| `MotionSection` | Staggered section animation wrapper |

### Layout & Navigation

| Component | Behavior |
|-----------|----------|
| **Sidebar** | Desktop: sticky, collapsible (260px ↔ 72px). Mobile/tablet (< 1200px): drawer with close button, auto-closes on navigate |
| **Navbar** | Landing variant (public) vs app variant (authenticated pages). Hamburger menu below `lg` breakpoint |
| **Footer** | Landing page only — links, newsletter, social |
| **Toast** | Global success/error/info notifications |
| **ConfirmationDialog** | Reusable delete/reset confirmations |
| **EmptyState** | Illustrated empty list states with optional CTA |
| **AnimatedOutlet** | Framer Motion page transitions between routes |
| **ScrollToTop** | Scroll to top or hash anchor on route change |

### Theming

- **Light/Dark mode** via Redux `themeSlice` → MUI theme + CSS `[data-theme]` attribute
- **Currency formatting** synced globally via `CurrencySync` component
- **Responsive breakpoints** aligned with MUI (`lg` = 1200px for sidebar)

---

## 12. Project Structure

```
travel-planner/
├── docs/
│   └── PROJECT_OVERVIEW.md     # This file
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── budget/             # ExpenseForm, ExpenseList, BudgetOverview, filters
│   │   ├── cards/              # TripCard, DestinationCard, WeatherCard, BudgetCard
│   │   ├── charts/             # Recharts wrapper (pie, bar)
│   │   ├── common/             # Navbar, Sidebar, Footer, Modal, Loader, EmptyState
│   │   ├── dashboard/          # WelcomeBanner, QuickActions, TravelCalendar, stats
│   │   ├── destination/        # Gallery, reviews, map, nearby attractions
│   │   ├── favorites/          # Grid, filters, stats
│   │   ├── landing/            # Hero, destinations, testimonials, newsletter
│   │   ├── settings/           # Profile, preferences, danger zone
│   │   ├── trips/              # TripForm, status tabs
│   │   ├── weather/            # Forecast, city selector, current weather
│   │   └── ui/                 # Glass card, gradients, theme toggle, motion
│   ├── context/
│   │   ├── AppContext.jsx
│   │   ├── LayoutContext.jsx   # Sidebar open/collapse state
│   │   ├── ThemeProvider.jsx   # MUI theme + CSS variables
│   │   └── ToastContext.jsx    # Toast notifications
│   ├── data/
│   │   ├── app.js              # App name, tagline
│   │   ├── categories.js       # Expense categories, trip statuses, sort options
│   │   └── navigation.js       # Sidebar nav items, footer links
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   ├── useLocalStorage.js
│   │   ├── useMediaQuery.js
│   │   └── useThemeMode.js
│   ├── layouts/
│   │   ├── LandingLayout.jsx
│   │   ├── MainLayout.jsx
│   │   └── constants.js        # Sidebar width, navbar height, breakpoints
│   ├── mock/                   # All seed data
│   ├── pages/                  # Route-level page components (13 pages)
│   ├── redux/
│   │   ├── slices/             # Feature slices
│   │   ├── thunks/             # Async actions
│   │   ├── selectors/          # Derived state selectors
│   │   ├── middleware/         # Theme persistence middleware
│   │   └── store.js
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── AnimatedOutlet.jsx
│   │   ├── paths.js
│   │   └── routeConfig.js
│   ├── services/               # Data access layer
│   ├── styles/                 # Design system
│   ├── utils/                  # currency, dates, budget, search, weather, scroll
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── jsconfig.json
├── package.json
└── README.md
```

---

## 13. Data Flow Examples

### Creating a Trip

```
User fills TripForm
  → dispatch(createTrip(formData))
    → Redux thunk generates unique ID, sets status "upcoming"
    → tripService.save(trips) → localStorage["travel_trips"]
    → Redux state updated with new trip
  → Toast: "Trip created successfully!"
  → navigate(/trip/:id)
```

### Adding an Expense

```
User fills ExpenseForm
  → dispatch(createExpense(data))
    → Redux thunk adds expense with generated ID
    → localStorageService.setExpenses()
    → Selectors recalculate: totalSpent, remainingBudget, expensesByCategory
  → Charts on Dashboard & Budget page update automatically
```

### Toggling Theme

```
User clicks ThemeToggle
  → dispatch(toggleMode())
  → persistMiddleware saves to localStorage["travel_settings"]
  → AppThemeProvider updates MUI theme + CSS variables
  → All components re-render with dark/light palette
```

### Resetting App Data

```
User clicks "Reset All Data" in Settings
  → Confirmation dialog
  → dispatch(resetAppData())
    → localStorageService.reset() — clears all keys, re-seeds mock data
    → All Redux slices updated with fresh defaults
  → Toast: "All data reset to defaults"
```

---

## 14. Limitations

The following are **not implemented** (by design — frontend-only project):

| Limitation | Notes |
|------------|-------|
| **No real authentication** | `isAuthenticated` is always `true`; no login/register |
| **No backend API** | All data is local to the browser |
| **No database** | LocalStorage only (cleared if user clears browser data) |
| **No real weather API** | Mock data for 10 cities; refresh re-reads storage |
| **No payment/booking** | Display-only pricing |
| **No live maps** | Map placeholder with coordinates only |
| **No email backend** | Newsletter is client-side UI only |
| **No multi-user** | Single user profile per browser |
| **No offline PWA** | Standard web app; no service worker |

---

## 15. Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server at http://localhost:5173 |
| `npm run build` | Create optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint on the codebase |

---

## License

MIT — Built for B.Tech Major Project.

---

*Last updated: July 2026*
