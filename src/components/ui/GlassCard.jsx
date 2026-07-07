import Paper from '@mui/material/Paper';
import { useThemeMode } from '@/hooks';
import { glassStyle, solidPanelStyle, cardHoverStyle } from '@/styles/mixins';

/**
 * Glassmorphism card with optional hover lift.
 */
export default function GlassCard({
  children,
  hover = true,
  solid = false,
  padding = 3,
  className = '',
  sx = {},
  ...props
}) {
  const { isDark } = useThemeMode();
  const surfaceStyle = solid ? solidPanelStyle(isDark) : glassStyle(isDark);

  return (
    <Paper
      elevation={0}
      className={`glass-card ${hover ? 'card-hover' : ''} ${className}`.trim()}
      sx={{
        p: padding,
        ...surfaceStyle,
        ...(hover ? cardHoverStyle : {}),
        ...sx,
      }}
      {...props}
    >
      {children}
    </Paper>
  );
}
