import { createAsyncThunk } from '@reduxjs/toolkit';
import localStorageService from '@/services/localStorageService';

export const fetchUserProfile = createAsyncThunk('user/fetchProfile', async () => {
  return localStorageService.getUser();
});

export const updateUserProfile = createAsyncThunk('user/updateProfile', async (profileData) => {
  const existing = localStorageService.getUser() ?? {};
  const updated = { ...existing, ...profileData };
  localStorageService.setUser(updated);
  return updated;
});
