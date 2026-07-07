import localStorageService from '@/services/localStorageService';

const THEME_ACTIONS = new Set([
  'theme/setMode',
  'theme/toggleMode',
  'theme/setNotifications',
  'theme/setCurrency',
  'theme/setLanguage',
]);

/**
 * Persists theme settings when sync reducers are dispatched.
 * Data thunks handle their own persistence.
 */
const persistMiddleware = (storeApi) => (next) => (action) => {
  const result = next(action);

  if (THEME_ACTIONS.has(action.type)) {
    const { theme } = storeApi.getState();
    localStorageService.setSettings({
      mode: theme.mode,
      notifications: theme.notifications,
      currency: theme.currency,
      language: theme.language,
    });
  }

  return result;
};

export default persistMiddleware;
