import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { GlassCard } from '@/components/ui';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import StarOutlinedIcon from '@mui/icons-material/StarOutlined';

/**
 * Summary stats bar for the favorites collection.
 */
export default function FavoriteStats({ count = 0, countries = 0, avgRating = 0 }) {
  const stats = [
    { label: 'Saved Places', value: count, icon: FavoriteOutlinedIcon, color: 'error.main' },
    { label: 'Countries', value: countries, icon: PublicOutlinedIcon, color: 'primary.main' },
    { label: 'Avg. Rating', value: avgRating.toFixed(1), icon: StarOutlinedIcon, color: 'warning.main' },
  ];

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
      {stats.map(({ label, value, icon: Icon, color }) => (
        <GlassCard key={label} hover={false} sx={{ flex: 1, p: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'action.hover',
              }}
            >
              <Icon sx={{ color, fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                {label}
              </Typography>
              <Typography variant="h6" fontWeight={800}>
                {value}
              </Typography>
            </Box>
          </Stack>
        </GlassCard>
      ))}
    </Stack>
  );
}
