/**
 * Centralized route path constants.
 * Prevents magic strings across the application.
 */
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  PLANNER: '/planner',
  TRIP_DETAILS: '/trip/:id',
  TRIPS: '/trips',
  DESTINATION: '/destination/:id',
  FAVORITES: '/favorites',
  WEATHER: '/weather',
  BUDGET: '/budget',
  SETTINGS: '/settings',
  NOT_FOUND: '*',
};

/** Build a trip details path from an id */
export const tripPath = (id) => `/trip/${id}`;

/** Build a destination details path from an id */
export const destinationPath = (id) => `/destination/${id}`;
