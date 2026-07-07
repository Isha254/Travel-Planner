import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import { GlassCard } from '@/components/ui';
import { formatTemperature, getWeatherIcon, getUvLabel, formatHumidity, formatWind } from '@/utils/weather';
import { formatRelative } from '@/utils/date';

/**
 * Large current-weather hero card.
 */
export default function CurrentWeather({ weather }) {
  if (!weather) return null;

  return (
    <GlassCard
      hover={false}
      sx={{
        background: 'linear-gradient(135deg, rgba(79,70,229,0.12) 0%, rgba(6,182,212,0.08) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -40,
          right: -40,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'var(--gradient-primary)',
          opacity: 0.06,
        }}
      />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={3}
      >
        <Box>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <Typography variant="h5" fontWeight={800}>
              {weather.city}
            </Typography>
            <Chip label={weather.country} size="small" variant="outlined" />
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {weather.description}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Updated {formatRelative(weather.lastUpdated)}
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" spacing={2}>
          <Typography sx={{ fontSize: { xs: '4rem', sm: '5rem' }, lineHeight: 1 }}>
            {getWeatherIcon(weather.condition)}
          </Typography>
          <Box>
            <Typography
              variant="h2"
              fontWeight={800}
              lineHeight={1}
              sx={{ fontSize: { xs: '3rem', sm: '3.5rem' } }}
            >
              {formatTemperature(weather.temperature)}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Feels like {formatTemperature(weather.feelsLike)}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </GlassCard>
  );
}

/**
 * Grid of detailed weather metrics.
 */
export function WeatherDetails({ weather }) {
  if (!weather) return null;

  const details = [
    { label: 'Humidity', value: formatHumidity(weather.humidity), icon: '💧' },
    { label: 'Wind', value: `${formatWind(weather.wind)} ${weather.windDirection ?? ''}`, icon: '💨' },
    { label: 'Rain Chance', value: `${weather.rain}%`, icon: '🌧️' },
    { label: 'Pressure', value: `${weather.pressure} hPa`, icon: '🌡️' },
    { label: 'UV Index', value: `${weather.uvIndex} (${getUvLabel(weather.uvIndex)})`, icon: '☀️' },
    { label: 'Visibility', value: `${weather.visibility} km`, icon: '👁️' },
  ];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' },
        gap: 2,
      }}
    >
      {details.map(({ label, value, icon }) => (
        <GlassCard key={label} hover={false} sx={{ p: 2, textAlign: 'center' }}>
          <Typography sx={{ fontSize: '1.5rem', mb: 0.5 }}>{icon}</Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            {label}
          </Typography>
          <Typography variant="subtitle2" fontWeight={700}>
            {value}
          </Typography>
        </GlassCard>
      ))}
    </Box>
  );
}
