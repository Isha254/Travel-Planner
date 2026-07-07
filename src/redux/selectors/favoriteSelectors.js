import { createSelector } from '@reduxjs/toolkit';

const selectFavoritesState = (state) => state.favorites;

export const selectAllFavorites = createSelector(
  selectFavoritesState,
  (favorites) => favorites.favorites,
);

export const selectFavoritesLoading = createSelector(
  selectFavoritesState,
  (favorites) => favorites.loading,
);

export const selectFavoritesCount = createSelector(
  selectAllFavorites,
  (favorites) => favorites.length,
);

export const selectIsFavorite = (id) =>
  createSelector(selectAllFavorites, (favorites) =>
    favorites.some((f) => f.id === id),
  );
