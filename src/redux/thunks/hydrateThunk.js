import { createAsyncThunk } from '@reduxjs/toolkit';
import localStorageService from '@/services/localStorageService';

/**
 * Initialize localStorage (if needed) and hydrate Redux from persisted data.
 */
export const hydrateStore = createAsyncThunk('app/hydrate', async () => {
  const { seeded, skipped } = localStorageService.initialize();
  const data = localStorageService.loadAll();

  return {
    ...data,
    meta: { seeded, skipped, initialized: localStorageService.isInitialized() },
  };
});

/**
 * Reset all app data to mock defaults (Settings page).
 */
export const resetAppData = createAsyncThunk('app/reset', async () => {
  localStorageService.reset();
  return localStorageService.loadAll();
});

