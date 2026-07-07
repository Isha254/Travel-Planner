import { useMemo, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useSelector } from 'react-redux';
import { createAppTheme } from '@/styles/theme';
import { getCssVariables } from '@/styles/mixins';
import { selectThemeMode } from '@/redux/selectors';

/**
 * Root theme provider — syncs MUI theme and CSS variables with Redux state.
 */
export default function AppThemeProvider({ children }) {
  const mode = useSelector(selectThemeMode);
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    root.style.colorScheme = mode;

    const vars = getCssVariables(mode);
    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [mode]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
