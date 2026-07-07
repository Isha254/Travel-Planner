import { createAsyncThunk } from '@reduxjs/toolkit';
import localStorageService from '@/services/localStorageService';

export const fetchFavorites = createAsyncThunk('favorites/fetchAll', async () => {
  return localStorageService.getFavorites();
});

export const addFavoritePlace = createAsyncThunk(
  'favorites/add',
  async (destination, { getState }) => {
    const exists = getState().favorites.favorites.some((f) => f.id === destination.id);
    if (exists) return destination;

    const favorites = [...getState().favorites.favorites, destination];
    localStorageService.setFavorites(favorites);
    return destination;
  },
);

export const removeFavoritePlace = createAsyncThunk(
  'favorites/remove',
  async (destinationId, { getState }) => {
    const favorites = getState().favorites.favorites.filter((f) => f.id !== destinationId);
    localStorageService.setFavorites(favorites);
    return destinationId;
  },
);
