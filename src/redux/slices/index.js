export { default as tripReducer } from './tripSlice';
export { default as weatherReducer } from './weatherSlice';
export { default as budgetReducer } from './budgetSlice';
export { default as favoriteReducer } from './favoriteSlice';
export { default as userReducer } from './userSlice';
export { default as themeReducer } from './themeSlice';

export { setTrips, clearTripError } from './tripSlice';
export { setExpenses, clearBudgetError } from './budgetSlice';
export { setFavorites, clearFavoriteError } from './favoriteSlice';
export { clearWeatherError } from './weatherSlice';
export { setAuthenticated, clearUserError } from './userSlice';
export {
  setMode,
  toggleMode,
  setNotifications,
  setCurrency,
  setLanguage,
} from './themeSlice';
