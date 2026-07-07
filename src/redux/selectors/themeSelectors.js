import { createSelector } from '@reduxjs/toolkit';

const selectThemeState = (state) => state.theme;

export const selectThemeMode = createSelector(selectThemeState, (theme) => theme.mode);
export const selectIsDarkMode = createSelector(selectThemeState, (theme) => theme.mode === 'dark');
export const selectCurrency = createSelector(selectThemeState, (theme) => theme.currency);
export const selectLanguage = createSelector(selectThemeState, (theme) => theme.language);
export const selectNotifications = createSelector(
  selectThemeState,
  (theme) => theme.notifications,
);
export const selectAllSettings = createSelector(selectThemeState, (theme) => ({
  mode: theme.mode,
  notifications: theme.notifications,
  currency: theme.currency,
  language: theme.language,
}));
