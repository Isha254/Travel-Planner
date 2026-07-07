import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import AirOutlinedIcon from '@mui/icons-material/AirOutlined';
import { GlassCard } from '@/components/ui';
import { ROUTES } from '@/routes';
import { formatTemperature, formatHumidity, formatWind, getWeatherIcon } from '@/utils/weather';

/**
 * Current weather card for dashboard.
 */
export default function WeatherCard({ weather, interactive = false }) {
  if (!weather) {
    return (
      <GlassCard hover={false} sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No weather data available</Typography>
      </GlassCard>
    );
  }

  return (
    <GlassCard
      hover={interactive}
      sx={{
        height: '100%',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        ...(interactive && {
          '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
        }),
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="h6" fontWeight={700}>
            {weather.city}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {weather.country}
          </Typography>
        </Box>
        <IconButton component={RouterLink} to={ROUTES.WEATHER} size="small" aria-label="View weather">
          <ArrowForwardIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
        <Typography sx={{ fontSize: '3rem', lineHeight: 1 }}>
          {getWeatherIcon(weather.condition)}
        </Typography>
        <Box>
          <Typography variant="h3" fontWeight={800} lineHeight={1}>
            {formatTemperature(weather.temperature)}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
            {weather.description ?? weather.condition?.replace('_', ' ')}
          </Typography>
        </Box>
      </Stack>

      <Stack direction="row" spacing={3}>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <WaterDropOutlinedIcon sx={{ fontSize: 16, color: 'info.main' }} />
          <Typography variant="caption" color="text.secondary">
            {formatHumidity(weather.humidity)}
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <AirOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            {formatWind(weather.wind)}
          </Typography>
        </Stack>
      </Stack>
    </GlassCard>
  );
}
