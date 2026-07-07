import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { GlassCard } from '@/components/ui';
import { formatTemperature, getWeatherIcon } from '@/utils/weather';

/**
 * Grid of all tracked cities — click to switch active weather.
 */
export default function WeatherCityGrid({ cities = [], activeId, onSelect }) {
  return (
    <Grid container spacing={2}>
      {cities.map((city) => {
        const isActive = city.id === activeId;
        return (
          <Grid key={city.id} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
            <GlassCard
              hover
              onClick={() => onSelect(city)}
              sx={{
                p: 2,
                cursor: 'pointer',
                textAlign: 'center',
                border: isActive ? '2px solid' : '2px solid transparent',
                borderColor: isActive ? 'primary.main' : 'transparent',
                transition: 'border-color 0.2s',
              }}
            >
              <Typography sx={{ fontSize: '1.75rem', mb: 0.5 }}>
                {getWeatherIcon(city.condition)}
              </Typography>
              <Typography variant="subtitle2" fontWeight={700} noWrap>
                {city.city}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block" noWrap>
                {city.country}
              </Typography>
              <Typography variant="h6" fontWeight={800} sx={{ mt: 0.5 }}>
                {formatTemperature(city.temperature)}
              </Typography>
            </GlassCard>
          </Grid>
        );
      })}
    </Grid>
  );
}
