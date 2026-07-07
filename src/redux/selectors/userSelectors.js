import { createSelector } from '@reduxjs/toolkit';

const selectUserState = (state) => state.user;

export const selectUserProfile = createSelector(selectUserState, (user) => user.profile);
export const selectIsAuthenticated = createSelector(
  selectUserState,
  (user) => user.isAuthenticated,
);
export const selectUserLoading = createSelector(selectUserState, (user) => user.loading);
