import { createAsyncThunk } from '@reduxjs/toolkit';
import tripService from '@/services/tripService';
import { generateId } from '@/utils/id';

export const fetchTrips = createAsyncThunk('trips/fetchAll', async () => {
  return tripService.getAll();
});

export const createTrip = createAsyncThunk('trips/create', async (tripData, { getState }) => {
  const newTrip = {
    id: generateId('trip'),
    status: 'upcoming',
    createdAt: new Date().toISOString(),
    ...tripData,
  };
  const trips = [...getState().trips.trips, newTrip];
  tripService.save(trips);
  return newTrip;
});

export const updateTripById = createAsyncThunk('trips/update', async (tripData, { getState }) => {
  const trips = getState().trips.trips.map((t) =>
    t.id === tripData.id ? { ...t, ...tripData, updatedAt: new Date().toISOString() } : t,
  );
  tripService.save(trips);
  return tripData;
});

export const deleteTripById = createAsyncThunk('trips/delete', async (tripId, { getState }) => {
  const trips = getState().trips.trips.filter((t) => t.id !== tripId);
  tripService.save(trips);
  return tripId;
});
