import Button from '@mui/material/Button';
import { gradientButtonStyle, accentButtonStyle } from '@/styles/mixins';

/**
 * Premium gradient button with primary and accent variants.
 */
export default function GradientButton({
  children,
  variant = 'primary',
  size = 'medium',
  startIcon,
  endIcon,
  sx = {},
  ...props
}) {
  const sizeMap = {
    small: { px: 2, py: 0.75, fontSize: '0.8125rem' },
    medium: { px: 3, py: 1.25 },
    large: { px: 4, py: 1.5, fontSize: '1rem' },
  };

  const variantStyle = variant === 'accent' ? accentButtonStyle : gradientButtonStyle;

  return (
    <Button
      variant="contained"
      disableElevation
      startIcon={startIcon}
      endIcon={endIcon}
      sx={{
        ...variantStyle,
        ...sizeMap[size],
        textTransform: 'none',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
