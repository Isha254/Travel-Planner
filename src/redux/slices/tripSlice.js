import { createSlice } from '@reduxjs/toolkit';
import { hydrateStore, resetAppData } from '@/redux/thunks/hydrateThunk';
import { fetchTrips, createTrip, updateTripById, deleteTripById } from '@/redux/thunks/tripThunks';

const initialState = {
  trips: [],
  loading: false,
  error: null,
  hydrated: false,
};

const tripSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    setTrips: (state, action) => {
      state.trips = action.payload;
    },
    clearTripError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateStore.fulfilled, (state, action) => {
        if (Array.isArray(action.payload.trips)) {
          state.trips = action.payload.trips;
        }
        state.hydrated = true;
      })
      .addCase(resetAppData.fulfilled, (state, action) => {
        if (Array.isArray(action.payload.trips)) {
          state.trips = action.payload.trips;
        }
      })
      .addCase(fetchTrips.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrips.fulfilled, (state, action) => {
        state.loading = false;
        state.trips = action.payload;
      })
      .addCase(fetchTrips.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to fetch trips';
      })
      .addCase(createTrip.pending, (state) => {
        state.loading = true;
      })
      .addCase(createTrip.fulfilled, (state, action) => {
        state.loading = false;
        state.trips.push(action.payload);
      })
      .addCase(createTrip.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to create trip';
      })
      .addCase(updateTripById.fulfilled, (state, action) => {
        const index = state.trips.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.trips[index] = { ...state.trips[index], ...action.payload };
        }
      })
      .addCase(deleteTripById.fulfilled, (state, action) => {
        state.trips = state.trips.filter((t) => t.id !== action.payload);
      });
  },
});

export const { setTrips, clearTripError } = tripSlice.actions;
export default tripSlice.reducer;
