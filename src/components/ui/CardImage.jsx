import { useState } from 'react';
import Box from '@mui/material/Box';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import { alpha, useTheme } from '@mui/material/styles';

/**
 * Card thumbnail with a consistent placeholder when the image is missing or fails to load.
 */
export default function CardImage({
  src,
  alt = '',
  height = 160,
  icon: Icon = ImageOutlinedIcon,
  sx = {},
}) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  return (
    <Box
      sx={{
        width: '100%',
        height,
        overflow: 'hidden',
        bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.12 : 0.06),
        borderBottom: `1px solid ${theme.palette.divider}`,
        ...sx,
      }}
    >
      {showPlaceholder ? (
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
          }}
        >
          <Icon sx={{ fontSize: 40, color: 'text.disabled', opacity: 0.7 }} aria-hidden />
        </Box>
      ) : (
        <Box
          component="img"
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      )}
    </Box>
  );
}
