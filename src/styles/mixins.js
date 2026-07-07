import { alpha } from '@mui/material/styles';
import { colors, gradients, radii, shadows } from './tokens';

/**
 * Glassmorphism surface styles — use with MUI sx prop or styled components.
 */
export const glassStyle = (isDark = false) => ({
  background: isDark ? colors.dark.surfaceGlass : colors.light.surfaceGlass,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  border: `1px solid ${isDark ? colors.dark.border : colors.light.border}`,
  borderRadius: `${radii.lg}px`,
  boxShadow: isDark ? shadows.darkCard : shadows.card,
});

/**
 * Opaque panel for forms and dense content.
 */
export const solidPanelStyle = (isDark = false) => ({
  background: isDark ? colors.dark.surfaceElevated : colors.light.surfaceElevated,
  border: `1px solid ${isDark ? colors.dark.border : colors.light.border}`,
  borderRadius: `${radii.lg}px`,
  boxShadow: isDark ? shadows.darkCard : shadows.card,
});

/**
 * Gradient button styles.
 */
export const gradientButtonStyle = {
  background: gradients.primary,
  color: '#FFFFFF',
  borderRadius: `${radii.md}px`,
  border: 'none',
  fontWeight: 600,
  padding: '10px 24px',
  cursor: 'pointer',
  transition: 'all 0.25s ease',
  boxShadow: shadows.soft,
  '&:hover': {
    background: gradients.primaryHover,
    boxShadow: shadows.glow,
    transform: 'translateY(-1px)',
  },
  '&:active': {
    transform: 'translateY(0)',
  },
  '&:disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
    transform: 'none',
  },
};

/**
 * Accent gradient button variant.
 */
export const accentButtonStyle = {
  background: gradients.accent,
  color: '#FFFFFF',
  borderRadius: `${radii.md}px`,
  fontWeight: 600,
  transition: 'all 0.25s ease',
  '&:hover': {
    boxShadow: '0 8px 24px rgba(249, 115, 22, 0.35)',
    transform: 'translateY(-1px)',
  },
};

/**
 * Gradient text for headings.
 */
export const gradientTextStyle = {
  background: gradients.text,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

/**
 * Card hover lift effect.
 */
export const cardHoverStyle = {
  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: shadows.elevated,
  },
};

/**
 * Soft focus ring for accessibility.
 */
export const focusRingStyle = {
  '&:focus-visible': {
    outline: 'none',
    boxShadow: `0 0 0 3px ${alpha(colors.primary.main, 0.35)}`,
  },
};

/**
 * Apply CSS custom properties to :root for non-MUI elements.
 */
export const getCssVariables = (mode = 'light') => {
  const isDark = mode === 'dark';
  const surface = isDark ? colors.dark : colors.light;

  return {
    '--color-primary': isDark ? colors.primary.light : colors.primary.main,
    '--color-primary-light': colors.primary.light,
    '--color-primary-dark': colors.primary.dark,
    '--color-secondary': isDark ? colors.secondary.light : colors.secondary.main,
    '--color-secondary-light': colors.secondary.light,
    '--color-accent': colors.accent.main,
    '--color-accent-light': colors.accent.light,
    '--color-background': surface.background,
    '--color-surface': surface.surface,
    '--color-surface-glass': surface.surfaceGlass,
    '--color-text-primary': surface.textPrimary,
    '--color-text-secondary': surface.textSecondary,
    '--color-text-muted': surface.textMuted,
    '--color-border': surface.border,
    '--shadow-soft': isDark ? shadows.darkCard : shadows.soft,
    '--shadow-card': isDark ? shadows.darkCard : shadows.card,
    '--shadow-elevated': isDark ? shadows.darkElevated : shadows.elevated,
    '--gradient-primary': gradients.primary,
    '--gradient-text': gradients.text,
  };
};
