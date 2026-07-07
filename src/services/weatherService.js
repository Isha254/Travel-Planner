import localStorageService from './localStorageService';

/**
 * Weather service — API placeholder for Module 14.
 */
const weatherService = {
  getAll: () => localStorageService.getWeather(),
  getByCity: (city) =>
    localStorageService.getWeather().find((w) => w.city === city) ?? null,
};

export default weatherService;
