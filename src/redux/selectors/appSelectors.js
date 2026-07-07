import { createSelector } from '@reduxjs/toolkit';

export const selectAppHydrated = createSelector(
  (state) => state.trips.hydrated,
  (state) => state.budget.hydrated,
  (state) => state.favorites.hydrated,
  (state) => state.weather.hydrated,
  (state) => state.user.hydrated,
  (state) => state.theme.hydrated,
  (...flags) => flags.every(Boolean),
);

export const selectAppLoading = createSelector(
  (state) => state.trips.loading,
  (state) => state.budget.loading,
  (state) => state.favorites.loading,
  (state) => state.weather.loading,
  (state) => state.user.loading,
  (...flags) => flags.some(Boolean),
);
