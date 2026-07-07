import { configureStore } from '@reduxjs/toolkit';
import {
  tripReducer,
  weatherReducer,
  budgetReducer,
  favoriteReducer,
  userReducer,
  themeReducer,
} from './slices';
import persistMiddleware from './middleware/persistMiddleware';

/**
 * Redux store with persistence middleware.
 */
const store = configureStore({
  reducer: {
    trips: tripReducer,
    weather: weatherReducer,
    budget: budgetReducer,
    favorites: favoriteReducer,
    user: userReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['app/hydrate/fulfilled', 'app/reset/fulfilled'],
      },
    }).concat(persistMiddleware),
  devTools: import.meta.env.DEV,
});

export default store;
