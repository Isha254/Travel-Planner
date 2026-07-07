import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined';
import { GlassCard } from '@/components/ui';

/**
 * Google Maps placeholder with coordinates.
 */
export default function MapPlaceholder({ latitude, longitude, name }) {
  const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

  return (
    <GlassCard hover={false} sx={{ mb: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <MapOutlinedIcon color="primary" />
          <Typography variant="h6" fontWeight={700}>
            Location
          </Typography>
        </Stack>
        <Typography
          component="a"
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="caption"
          color="primary"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            textDecoration: 'none',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          Open in Maps <OpenInNewOutlinedIcon sx={{ fontSize: 14 }} />
        </Typography>
      </Stack>

      <Box
        sx={{
          height: 280,
          borderRadius: 2,
          overflow: 'hidden',
          position: 'relative',
          background: `
            linear-gradient(135deg, rgba(79,70,229,0.08) 0%, rgba(6,182,212,0.08) 100%),
            repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(148,163,184,0.15) 39px, rgba(148,163,184,0.15) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(148,163,184,0.15) 39px, rgba(148,163,184,0.15) 40px)
          `,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Stack alignItems="center" spacing={1}>
          <MapOutlinedIcon sx={{ fontSize: 48, color: 'primary.main', opacity: 0.5 }} />
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {latitude?.toFixed(4)}°, {longitude?.toFixed(4)}°
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            Google Maps integration placeholder
          </Typography>
        </Stack>

        {/* Pin marker */}
        <Box
          sx={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            width: 24,
            height: 24,
            borderRadius: '50% 50% 50% 0',
            bgcolor: 'primary.main',
            transform: 'translate(-50%, -100%) rotate(-45deg)',
            boxShadow: 2,
            '&::after': {
              content: '""',
              position: 'absolute',
              width: 10,
              height: 10,
              bgcolor: 'white',
              borderRadius: '50%',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            },
          }}
        />
      </Box>
    </GlassCard>
  );
}
