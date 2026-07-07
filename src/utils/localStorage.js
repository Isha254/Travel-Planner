/**
 * LocalStorage key constants.
 * Must match keys defined in project spec.
 */
export const STORAGE_KEYS = {
  USER: 'travel_user',
  DESTINATIONS: 'travel_destinations',
  TRIPS: 'travel_trips',
  WEATHER: 'travel_weather',
  BUDGET: 'travel_budget',
  EXPENSES: 'travel_expenses',
  FAVORITES: 'travel_favorites',
  SETTINGS: 'travel_settings',
};

/**
 * Check whether a key exists in localStorage (not just empty fallback).
 */
export const hasItem = (key) => {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
};

/**
 * Read and parse JSON from localStorage.
 */
export const getItem = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

/**
 * Stringify and save to localStorage.
 */
export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

/**
 * Remove a key from localStorage.
 */
export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
};

/**
 * Clear all travel-planner keys.
 */
export const clearAll = () => {
  Object.values(STORAGE_KEYS).forEach(removeItem);
};

/**
 * Returns which storage keys currently have data.
 */
export const getStorageStatus = () =>
  Object.entries(STORAGE_KEYS).reduce((acc, [name, key]) => {
    acc[name] = hasItem(key);
    return acc;
  }, {});

/**
 * Seed a key only when it does not already exist in localStorage.
 * @returns {boolean} true if data was seeded
 */
export const seedIfMissing = (key, data) => {
  if (hasItem(key)) return false;
  return setItem(key, data);
};
