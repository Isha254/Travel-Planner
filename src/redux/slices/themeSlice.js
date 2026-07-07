import { createSlice } from '@reduxjs/toolkit';
import { hydrateStore, resetAppData } from '@/redux/thunks/hydrateThunk';
import { fetchSettings, saveSettings } from '@/redux/thunks/themeThunks';

const initialState = {
  mode: 'light',
  notifications: true,
  currency: 'INR',
  language: 'en',
  hydrated: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setMode: (state, action) => {
      state.mode = action.payload;
    },
    toggleMode: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload;
    },
    setCurrency: (state, action) => {
      state.currency = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateStore.fulfilled, (state, action) => {
        const settings = action.payload.settings;
        if (settings && Object.keys(settings).length > 0) {
          state.mode = settings.mode ?? state.mode;
          state.notifications = settings.notifications ?? state.notifications;
          state.currency = settings.currency ?? state.currency;
          state.language = settings.language ?? state.language;
        }
        state.hydrated = true;
      })
      .addCase(resetAppData.fulfilled, (state, action) => {
        const settings = action.payload.settings;
        if (settings && Object.keys(settings).length > 0) {
          state.mode = settings.mode ?? state.mode;
          state.notifications = settings.notifications ?? state.notifications;
          state.currency = settings.currency ?? state.currency;
          state.language = settings.language ?? state.language;
        }
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        if (action.payload && Object.keys(action.payload).length) {
          Object.assign(state, { ...state, ...action.payload });
        }
      })
      .addCase(saveSettings.fulfilled, (state, action) => {
        Object.assign(state, action.payload);
      });
  },
});

export const {
  setMode,
  toggleMode,
  setNotifications,
  setCurrency,
  setLanguage,
} = themeSlice.actions;
export default themeSlice.reducer;
