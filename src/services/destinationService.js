import localStorageService from './localStorageService';

/**
 * Destination data service.
 * Mock data integration in Module 7.
 */
const destinationService = {
  getAll: () => localStorageService.getDestinations(),
  getById: (id) => localStorageService.getDestinations().find((d) => d.id === id) ?? null,
  getNearby: (destination, limit = 3) => {
    if (!destination) return [];
    return localStorageService
      .getDestinations()
      .filter((d) => d.country === destination.country && d.id !== destination.id)
      .slice(0, limit);
  },
  search: (query) => {
    const lower = query.toLowerCase();
    return localStorageService.getDestinations().filter(
      (d) =>
        d.name.toLowerCase().includes(lower) ||
        d.country.toLowerCase().includes(lower) ||
        d.city.toLowerCase().includes(lower),
    );
  },
};

export default destinationService;
