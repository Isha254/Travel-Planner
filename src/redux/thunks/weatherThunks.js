import { createAsyncThunk } from '@reduxjs/toolkit';
import weatherService from '@/services/weatherService';

export const fetchWeatherData = createAsyncThunk('weather/fetchAll', async () => {
  return weatherService.getAll();
});

export const setActiveWeather = createAsyncThunk('weather/setCurrent', async (weather) => {
  return weather;
});
