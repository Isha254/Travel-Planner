import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { motion } from 'framer-motion';
import { useThemeMode } from '@/hooks';

const BUTTON_SIZES = {
  small: 36,
  medium: 40,
  large: 44,
};

/**
 * Animated dark / light mode toggle button.
 */
export default function ThemeToggle({ size = 'medium' }) {
  const { isDark, toggle } = useThemeMode();
  const dimension = BUTTON_SIZES[size] ?? BUTTON_SIZES.medium;

  return (
    <Tooltip
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      arrow
      placement="bottom"
      enterTouchDelay={0}
    >
      <Box
        component="span"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          lineHeight: 0,
        }}
      >
        <IconButton
          onClick={toggle}
          size={size}
          aria-label="Toggle theme"
          sx={{
            width: dimension,
            height: dimension,
            minWidth: dimension,
            minHeight: dimension,
            p: 0,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            transition: 'transform 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              transform: 'scale(1.06)',
              bgcolor: 'action.hover',
            },
            '&:active': {
              transform: 'scale(0.94)',
            },
          }}
        >
          <motion.span
            key={isDark ? 'dark' : 'light'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isDark ? (
              <LightModeOutlinedIcon fontSize={size} color="warning" />
            ) : (
              <DarkModeOutlinedIcon fontSize={size} color="primary" />
            )}
          </motion.span>
        </IconButton>
      </Box>
    </Tooltip>
  );
}
