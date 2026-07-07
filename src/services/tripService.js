import localStorageService from './localStorageService';

/**
 * Trip CRUD service.
 */
const tripService = {
  getAll: () => localStorageService.getTrips(),
  getById: (id) => localStorageService.getTrips().find((t) => t.id === id) ?? null,
  save: (trips) => localStorageService.setTrips(trips),
};

export default tripService;
