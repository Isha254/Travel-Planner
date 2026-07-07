import { createSelector } from '@reduxjs/toolkit';

const selectWeatherState = (state) => state.weather;

export const selectCurrentWeather = createSelector(
  selectWeatherState,
  (weather) => weather.current,
);

export const selectWeatherForecast = createSelector(
  selectWeatherState,
  (weather) => weather.forecast,
);

export const selectAllWeather = createSelector(
  selectWeatherState,
  (weather) => weather.allWeather,
);

export const selectWeatherLoading = createSelector(
  selectWeatherState,
  (weather) => weather.loading,
);

export const selectWeatherByCity = (city) =>
  createSelector(selectAllWeather, (all) => all.find((w) => w.city === city) ?? null);
