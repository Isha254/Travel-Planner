import { createTheme, alpha } from '@mui/material/styles';
import { colors, gradients, radii, shadows, typography } from './tokens';

/**
 * Build a complete MUI theme for the given mode.
 * @param {'light' | 'dark'} mode
 */
export const createAppTheme = (mode = 'light') => {
  const isDark = mode === 'dark';
  const surface = isDark ? colors.dark : colors.light;

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? colors.primary.light : colors.primary.main,
        light: colors.primary.light,
        dark: colors.primary.dark,
        contrastText: colors.primary.contrast,
      },
      secondary: {
        main: isDark ? colors.secondary.light : colors.secondary.main,
        light: colors.secondary.light,
        dark: colors.secondary.dark,
        contrastText: colors.secondary.contrast,
      },
      error: { main: '#EF4444' },
      warning: { main: colors.accent.main },
      info: { main: colors.secondary.main },
      success: { main: '#10B981' },
      background: {
        default: surface.background,
        paper: surface.surface,
      },
      text: {
        primary: surface.textPrimary,
        secondary: surface.textSecondary,
        disabled: surface.textMuted,
      },
      divider: surface.divider,
      action: {
        hover: isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.04)',
        selected: isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(79, 70, 229, 0.08)',
        disabled: isDark ? 'rgba(148, 163, 184, 0.24)' : 'rgba(15, 23, 42, 0.26)',
        disabledBackground: isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.12)',
      },
    },

    typography: {
      fontFamily: typography.fontPrimary,
      h1: {
        fontFamily: typography.fontDisplay,
        fontWeight: 800,
        fontSize: '3rem',
        lineHeight: 1.15,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: typography.fontDisplay,
        fontWeight: 700,
        fontSize: '2.25rem',
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
      },
      h3: {
        fontFamily: typography.fontDisplay,
        fontWeight: 700,
        fontSize: '1.75rem',
        lineHeight: 1.25,
      },
      h4: {
        fontFamily: typography.fontDisplay,
        fontWeight: 600,
        fontSize: '1.375rem',
        lineHeight: 1.3,
      },
      h5: {
        fontFamily: typography.fontDisplay,
        fontWeight: 600,
        fontSize: '1.125rem',
        lineHeight: 1.4,
      },
      h6: {
        fontFamily: typography.fontDisplay,
        fontWeight: 600,
        fontSize: '1rem',
        lineHeight: 1.5,
      },
      subtitle1: { fontWeight: 500, fontSize: '1rem' },
      subtitle2: { fontWeight: 500, fontSize: '0.875rem' },
      body1: { fontSize: '1rem', lineHeight: 1.6 },
      body2: { fontSize: '0.875rem', lineHeight: 1.6 },
      button: { textTransform: 'none', fontWeight: 600 },
      caption: { fontSize: '0.75rem' },
      overline: {
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
      },
    },

    shape: {
      borderRadius: radii.md,
    },

    shadows: [
      'none',
      shadows.soft,
      shadows.card,
      shadows.elevated,
      ...Array(21).fill(isDark ? shadows.darkCard : shadows.card),
    ],

    components: {
      MuiTypography: {
        styleOverrides: {
          root: {
            '&.MuiTypography-colorTextSecondary': {
              color: surface.textSecondary,
            },
            '&.MuiTypography-colorTextDisabled': {
              color: surface.textMuted,
            },
          },
        },
      },

      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: surface.background,
            backgroundImage: isDark ? 'none' : gradients.mesh,
            backgroundAttachment: 'fixed',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
        },
      },

      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: radii.md,
            padding: '10px 22px',
            fontWeight: 600,
            transition: 'all 0.25s ease',
          },
          containedPrimary: {
            background: gradients.primary,
            '&:hover': {
              background: gradients.primaryHover,
              boxShadow: shadows.glow,
            },
          },
          outlined: {
            borderWidth: '1.5px',
            '&:hover': {
              borderWidth: '1.5px',
              backgroundColor: alpha(colors.primary.main, 0.06),
            },
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: radii.lg,
            boxShadow: isDark ? shadows.darkCard : shadows.card,
            border: `1px solid ${surface.border}`,
            backgroundImage: 'none',
            transition: 'box-shadow 0.25s ease, transform 0.25s ease',
            '&:hover': {
              boxShadow: isDark ? shadows.darkElevated : shadows.elevated,
            },
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          rounded: {
            borderRadius: radii.lg,
          },
          elevation1: {
            boxShadow: isDark ? shadows.darkCard : shadows.soft,
          },
        },
      },

      MuiAppBar: {
        defaultProps: {
          color: 'default',
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          colorDefault: {
            backgroundColor: surface.surface,
            color: surface.textPrimary,
          },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? alpha(surface.surface, 0.6) : '#FFFFFF',
            '& fieldset': {
              borderColor: surface.border,
            },
            '&:hover fieldset': {
              borderColor: isDark ? colors.primary.light : colors.primary.main,
            },
            '&.Mui-focused fieldset': {
              borderColor: colors.primary.main,
            },
          },
          input: {
            color: surface.textPrimary,
          },
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: surface.textSecondary,
            '&.Mui-focused': {
              color: colors.primary.main,
            },
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: radii.md,
              transition: 'box-shadow 0.2s ease',
              '&.Mui-focused': {
                boxShadow: `0 0 0 3px ${alpha(colors.primary.main, 0.15)}`,
              },
            },
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: radii.sm,
            fontWeight: 500,
          },
          filled: {
            backgroundColor: alpha(colors.primary.main, isDark ? 0.2 : 0.1),
            color: isDark ? colors.primary.light : colors.primary.main,
          },
        },
      },

      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: radii.md,
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: alpha(colors.primary.main, 0.08),
            },
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            borderRadius: radii.sm,
            fontSize: '0.8125rem',
            padding: '6px 12px',
          },
        },
      },

      MuiSwitch: {
        styleOverrides: {
          switchBase: {
            '&.Mui-checked': {
              color: colors.primary.main,
              '& + .MuiSwitch-track': {
                backgroundColor: colors.primary.main,
                opacity: 0.6,
              },
            },
          },
        },
      },
    },
  });
};

export { colors, gradients, shadows, radii, typography } from './tokens';
