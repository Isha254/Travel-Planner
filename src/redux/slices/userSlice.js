import { createSlice } from '@reduxjs/toolkit';
import { hydrateStore, resetAppData } from '@/redux/thunks/hydrateThunk';
import { fetchUserProfile, updateUserProfile } from '@/redux/thunks/userThunks';

const initialState = {
  profile: {
    name: 'Traveler',
    email: 'traveler@example.com',
    avatar: null,
  },
  isAuthenticated: true,
  loading: false,
  error: null,
  hydrated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthenticated: (state, action) => {
      state.isAuthenticated = action.payload;
    },
    clearUserError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateStore.fulfilled, (state, action) => {
        if (action.payload.user) {
          state.profile = { ...state.profile, ...action.payload.user };
        }
        state.hydrated = true;
      })
      .addCase(resetAppData.fulfilled, (state, action) => {
        if (action.payload.user) {
          state.profile = { ...state.profile, ...action.payload.user };
        }
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        if (action.payload) {
          state.profile = { ...state.profile, ...action.payload };
        }
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = { ...state.profile, ...action.payload };
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to update profile';
      });
  },
});

export const { setAuthenticated, clearUserError } = userSlice.actions;
export default userSlice.reducer;
