import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { useTheme } from '@mui/material/styles';
import { toggleMode, setMode } from '@/redux/slices/themeSlice';
import { saveSettings } from '@/redux/thunks/themeThunks';
import { selectThemeMode } from '@/redux/selectors';

/**
 * Hook for accessing and toggling the application theme.
 */
export default function useThemeMode() {
  const dispatch = useDispatch();
  const mode = useSelector(selectThemeMode);
  const muiTheme = useTheme();
  const isDark = mode === 'dark';

  const toggle = useCallback(() => {
    dispatch(toggleMode());
    dispatch(saveSettings({}));
  }, [dispatch]);

  const setThemeMode = useCallback(
    (newMode) => {
      dispatch(setMode(newMode));
      dispatch(saveSettings({ mode: newMode }));
    },
    [dispatch],
  );

  return {
    mode,
    isDark,
    isLight: !isDark,
    toggle,
    setMode: setThemeMode,
    theme: muiTheme,
  };
}
