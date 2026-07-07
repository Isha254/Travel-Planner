import Typography from '@mui/material/Typography';
import { gradientTextStyle } from '@/styles/mixins';

/**
 * Display heading with gradient text effect.
 */
export default function GradientHeading({
  children,
  variant = 'h2',
  component,
  sx = {},
  ...props
}) {
  return (
    <Typography
      variant={variant}
      component={component ?? variant}
      sx={{ ...gradientTextStyle, ...sx }}
      {...props}
    >
      {children}
    </Typography>
  );
}
