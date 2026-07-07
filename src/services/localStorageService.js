import {
  STORAGE_KEYS,
  hasItem,
  getItem,
  setItem,
  clearAll,
  getStorageStatus,
  seedIfMissing,
} from '@/utils/localStorage';
import {
  mockDestinations,
  mockTrips,
  mockWeather,
  mockExpenses,
  mockFavorites,
  mockUser,
  mockSettings,
  mockBudget,
} from '@/mock';

/**
 * Seeds localStorage with mock data for any missing keys.
 * Never overwrites existing data.
 * @returns {{ seeded: string[], skipped: string[] }}
 */
export const initializeLocalStorage = () => {
  const seeds = [
    { key: STORAGE_KEYS.USER, data: mockUser, label: 'USER' },
    { key: STORAGE_KEYS.DESTINATIONS, data: mockDestinations, label: 'DESTINATIONS' },
    { key: STORAGE_KEYS.TRIPS, data: mockTrips, label: 'TRIPS' },
    { key: STORAGE_KEYS.WEATHER, data: mockWeather, label: 'WEATHER' },
    { key: STORAGE_KEYS.BUDGET, data: mockBudget, label: 'BUDGET' },
    { key: STORAGE_KEYS.EXPENSES, data: mockExpenses, label: 'EXPENSES' },
    { key: STORAGE_KEYS.FAVORITES, data: mockFavorites, label: 'FAVORITES' },
    { key: STORAGE_KEYS.SETTINGS, data: mockSettings, label: 'SETTINGS' },
  ];

  const seeded = [];
  const skipped = [];

  seeds.forEach(({ key, data, label }) => {
    if (seedIfMissing(key, data)) {
      seeded.push(label);
    } else {
      skipped.push(label);
    }
  });

  if (import.meta.env.DEV && seeded.length) {
    console.info('[My Adventure] LocalStorage initialized:', seeded.join(', '));
  }

  return { seeded, skipped };
};

/**
 * Check if all storage keys have been initialized.
 */
export const isStorageInitialized = () =>
  Object.values(STORAGE_KEYS).every((key) => hasItem(key));

/**
 * Reset all data — clears storage and re-seeds with mock defaults.
 * Used by Settings page "Reset Data" action.
 */
export const resetLocalStorage = () => {
  clearAll();
  return initializeLocalStorage();
};

/**
 * Read all application data from localStorage.
 */
export const loadAllFromStorage = () => ({
  user: getItem(STORAGE_KEYS.USER),
  destinations: getItem(STORAGE_KEYS.DESTINATIONS, []),
  trips: getItem(STORAGE_KEYS.TRIPS, []),
  weather: getItem(STORAGE_KEYS.WEATHER, []),
  budget: getItem(STORAGE_KEYS.BUDGET, { total: 0 }),
  expenses: getItem(STORAGE_KEYS.EXPENSES, []),
  favorites: getItem(STORAGE_KEYS.FAVORITES, []),
  settings: getItem(STORAGE_KEYS.SETTINGS, {}),
});

const localStorageService = {
  keys: STORAGE_KEYS,

  initialize: initializeLocalStorage,
  reset: resetLocalStorage,
  isInitialized: isStorageInitialized,
  getStatus: getStorageStatus,
  loadAll: loadAllFromStorage,

  getUser: () => getItem(STORAGE_KEYS.USER),
  setUser: (data) => setItem(STORAGE_KEYS.USER, data),

  getDestinations: () => getItem(STORAGE_KEYS.DESTINATIONS, []),
  setDestinations: (data) => setItem(STORAGE_KEYS.DESTINATIONS, data),

  getTrips: () => getItem(STORAGE_KEYS.TRIPS, []),
  setTrips: (data) => setItem(STORAGE_KEYS.TRIPS, data),

  getWeather: () => getItem(STORAGE_KEYS.WEATHER, []),
  setWeather: (data) => setItem(STORAGE_KEYS.WEATHER, data),

  getBudget: () => getItem(STORAGE_KEYS.BUDGET, { total: 0 }),
  setBudget: (data) => setItem(STORAGE_KEYS.BUDGET, data),

  getExpenses: () => getItem(STORAGE_KEYS.EXPENSES, []),
  setExpenses: (data) => setItem(STORAGE_KEYS.EXPENSES, data),

  getFavorites: () => getItem(STORAGE_KEYS.FAVORITES, []),
  setFavorites: (data) => setItem(STORAGE_KEYS.FAVORITES, data),

  getSettings: () => getItem(STORAGE_KEYS.SETTINGS, {}),
  setSettings: (data) => setItem(STORAGE_KEYS.SETTINGS, data),
};

export default localStorageService;
