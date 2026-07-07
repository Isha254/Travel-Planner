/**
 * Design tokens — single source of truth for the Travel Planner design system.
 */
export const colors = {
  primary: {
    main: '#4F46E5',
    light: '#6366F1',
    dark: '#4338CA',
    contrast: '#FFFFFF',
  },
  secondary: {
    main: '#06B6D4',
    light: '#22D3EE',
    dark: '#0891B2',
    contrast: '#FFFFFF',
  },
  accent: {
    main: '#F97316',
    light: '#FB923C',
    dark: '#EA580C',
    contrast: '#FFFFFF',
  },
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceGlass: 'rgba(255, 255, 255, 0.94)',
    surfaceElevated: '#FFFFFF',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    border: 'rgba(148, 163, 184, 0.25)',
    divider: 'rgba(148, 163, 184, 0.15)',
  },
  dark: {
    background: '#0B1120',
    surface: '#1E293B',
    surfaceGlass: 'rgba(30, 41, 59, 0.94)',
    surfaceElevated: '#243044',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    border: 'rgba(148, 163, 184, 0.18)',
    divider: 'rgba(148, 163, 184, 0.12)',
  },
};

export const gradients = {
  primary: 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 100%)',
  primaryHover: 'linear-gradient(135deg, #4338CA 0%, #0891B2 100%)',
  accent: 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
  hero: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)',
  text: 'linear-gradient(135deg, #4F46E5, #06B6D4)',
  mesh: `
    radial-gradient(at 40% 20%, rgba(79, 70, 229, 0.15) 0px, transparent 50%),
    radial-gradient(at 80% 0%, rgba(6, 182, 212, 0.12) 0px, transparent 50%),
    radial-gradient(at 0% 50%, rgba(249, 115, 22, 0.08) 0px, transparent 50%)
  `,
};

export const shadows = {
  soft: '0 4px 24px rgba(15, 23, 42, 0.06)',
  card: '0 8px 32px rgba(15, 23, 42, 0.08)',
  elevated: '0 16px 48px rgba(79, 70, 229, 0.12)',
  glow: '0 8px 32px rgba(79, 70, 229, 0.25)',
  darkCard: '0 8px 32px rgba(0, 0, 0, 0.35)',
  darkElevated: '0 16px 48px rgba(0, 0, 0, 0.45)',
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  fontPrimary: '"Inter", system-ui, -apple-system, sans-serif',
  fontDisplay: '"Plus Jakarta Sans", "Inter", sans-serif',
};

export const transitions = {
  fast: '150ms ease',
  base: '250ms ease',
  slow: '400ms ease',
};
