import { createSlice } from '@reduxjs/toolkit';
import { hydrateStore, resetAppData } from '@/redux/thunks/hydrateThunk';
import { fetchFavorites, addFavoritePlace, removeFavoritePlace } from '@/redux/thunks/favoriteThunks';

const initialState = {
  favorites: [],
  loading: false,
  error: null,
  hydrated: false,
};

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites: (state, action) => {
      state.favorites = action.payload;
    },
    clearFavoriteError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateStore.fulfilled, (state, action) => {
        if (Array.isArray(action.payload.favorites)) {
          state.favorites = action.payload.favorites;
        }
        state.hydrated = true;
      })
      .addCase(resetAppData.fulfilled, (state, action) => {
        if (Array.isArray(action.payload.favorites)) {
          state.favorites = action.payload.favorites;
        }
      })
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to fetch favorites';
      })
      .addCase(addFavoritePlace.fulfilled, (state, action) => {
        if (!state.favorites.find((f) => f.id === action.payload.id)) {
          state.favorites.push(action.payload);
        }
      })
      .addCase(removeFavoritePlace.fulfilled, (state, action) => {
        state.favorites = state.favorites.filter((f) => f.id !== action.payload);
      });
  },
});

export const { setFavorites, clearFavoriteError } = favoriteSlice.actions;
export default favoriteSlice.reducer;
