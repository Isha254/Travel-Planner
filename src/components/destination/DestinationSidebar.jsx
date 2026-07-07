import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { GlassCard } from '@/components/ui';
import { formatCurrency } from '@/utils/currency';
import { formatTemperature, formatHumidity, formatWind, getWeatherIcon } from '@/utils/weather';

/**
 * Weather and budget side panel for destination details.
 */
export default function DestinationSidebar({ destination, weather }) {
  const budget = destination?.budget ?? {};

  return (
    <Stack spacing={2}>
      <GlassCard hover={false}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          Current Weather
        </Typography>
        {weather ? (
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography sx={{ fontSize: '2.5rem' }}>
              {getWeatherIcon(weather.condition)}
            </Typography>
            <Box>
              <Typography variant="h4" fontWeight={800}>
                {formatTemperature(weather.temperature)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                {weather.description ?? weather.condition?.replace('_', ' ')}
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  💧 {formatHumidity(weather.humidity)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  💨 {formatWind(weather.wind)}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Weather data unavailable for this location.
          </Typography>
        )}
      </GlassCard>

      <GlassCard hover={false}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          Estimated Budget
        </Typography>
        <Grid container spacing={1.5}>
          {[
            { label: 'Daily', value: budget.daily },
            { label: 'Weekly', value: budget.weekly },
            { label: 'Luxury', value: budget.luxury },
          ].map(({ label, value }) => (
            <Grid key={label} size={4}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: 'action.hover',
                  textAlign: 'center',
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  {label}
                </Typography>
                <Typography variant="subtitle2" fontWeight={700} color="primary">
                  {formatCurrency(value ?? 0)}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </GlassCard>

      <GlassCard hover={false}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          Best Time to Visit
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {destination?.bestSeason}
        </Typography>
      </GlassCard>
    </Stack>
  );
}
