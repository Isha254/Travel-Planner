import { createSlice } from '@reduxjs/toolkit';
import { hydrateStore, resetAppData } from '@/redux/thunks/hydrateThunk';
import { fetchWeatherData, setActiveWeather } from '@/redux/thunks/weatherThunks';

const initialState = {
  current: null,
  forecast: [],
  allWeather: [],
  loading: false,
  error: null,
  hydrated: false,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    clearWeatherError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateStore.fulfilled, (state, action) => {
        const weatherData = action.payload.weather;
        if (Array.isArray(weatherData)) {
          state.allWeather = weatherData;
          if (weatherData.length > 0) {
            state.current = weatherData[0];
            state.forecast = weatherData[0]?.forecast ?? [];
          }
        }
        state.hydrated = true;
      })
      .addCase(resetAppData.fulfilled, (state, action) => {
        const weatherData = action.payload.weather;
        if (Array.isArray(weatherData)) {
          state.allWeather = weatherData;
          state.current = weatherData[0] ?? null;
          state.forecast = weatherData[0]?.forecast ?? [];
        }
      })
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.loading = false;
        state.allWeather = action.payload;
        if (action.payload.length && !state.current) {
          state.current = action.payload[0];
          state.forecast = action.payload[0]?.forecast ?? [];
        }
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to fetch weather';
      })
      .addCase(setActiveWeather.fulfilled, (state, action) => {
        state.current = action.payload;
        state.forecast = action.payload?.forecast ?? [];
      });
  },
});

export const { clearWeatherError } = weatherSlice.actions;
export default weatherSlice.reducer;
