import { createAsyncThunk } from '@reduxjs/toolkit';
import localStorageService from '@/services/localStorageService';

export const fetchSettings = createAsyncThunk('theme/fetchSettings', async () => {
  return localStorageService.getSettings();
});

export const saveSettings = createAsyncThunk(
  'theme/saveSettings',
  async (settings, { getState }) => {
    const current = getState().theme;
    const merged = {
      mode: current.mode,
      notifications: current.notifications,
      currency: current.currency,
      language: current.language,
      ...settings,
    };
    localStorageService.setSettings(merged);
    return merged;
  },
);
