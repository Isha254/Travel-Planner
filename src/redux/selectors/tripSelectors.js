import { createSelector } from '@reduxjs/toolkit';
import { TRIP_STATUS } from '@/data/categories';
import { calculateTotal, calculateRemaining } from '@/utils/budget';

const selectTripsState = (state) => state.trips;

export const selectAllTrips = createSelector(selectTripsState, (trips) => trips.trips);
export const selectTripsLoading = createSelector(selectTripsState, (trips) => trips.loading);
export const selectTripsError = createSelector(selectTripsState, (trips) => trips.error);
export const selectTripsHydrated = createSelector(selectTripsState, (trips) => trips.hydrated);

export const selectTripById = (id) =>
  createSelector(selectAllTrips, (trips) => trips.find((t) => t.id === id) ?? null);

export const selectTripsByStatus = (status) =>
  createSelector(selectAllTrips, (trips) => trips.filter((t) => t.status === status));

export const selectUpcomingTrips = createSelector(selectAllTrips, (trips) =>
  trips.filter((t) => t.status === TRIP_STATUS.UPCOMING),
);

export const selectCompletedTrips = createSelector(selectAllTrips, (trips) =>
  trips.filter((t) => t.status === TRIP_STATUS.COMPLETED),
);

export const selectCancelledTrips = createSelector(selectAllTrips, (trips) =>
  trips.filter((t) => t.status === TRIP_STATUS.CANCELLED),
);

export const selectTripCount = createSelector(selectAllTrips, (trips) => trips.length);
