import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { GlassCard } from '@/components/ui';
import { formatTemperature, getWeatherIcon } from '@/utils/weather';
import { formatDate } from '@/utils/date';

/**
 * Single day in the 7-day forecast.
 */
export default function ForecastDay({ day, isToday = false }) {
  return (
    <GlassCard
      hover={false}
      sx={{
        p: 2,
        textAlign: 'center',
        minWidth: 100,
        flex: 1,
        bgcolor: isToday ? 'action.selected' : undefined,
        border: isToday ? '1px solid' : undefined,
        borderColor: isToday ? 'primary.main' : undefined,
      }}
    >
      <Typography variant="caption" fontWeight={isToday ? 700 : 500} color={isToday ? 'primary' : 'text.secondary'}>
        {isToday ? 'Today' : day.day ?? formatDate(day.date, 'ddd')}
      </Typography>
      <Typography sx={{ fontSize: '2rem', my: 1, lineHeight: 1 }}>
        {getWeatherIcon(day.condition)}
      </Typography>
      <Stack direction="row" justifyContent="center" spacing={0.5}>
        <Typography variant="subtitle2" fontWeight={700}>
          {formatTemperature(day.high)}
        </Typography>
        <Typography variant="subtitle2" color="text.secondary">
          {formatTemperature(day.low)}
        </Typography>
      </Stack>
      {day.rain > 30 && (
        <Typography variant="caption" color="info.main" display="block" sx={{ mt: 0.5 }}>
          {day.rain}% rain
        </Typography>
      )}
    </GlassCard>
  );
}

/**
 * Horizontal scrollable 7-day forecast row.
 */
export function ForecastRow({ forecast = [] }) {
  if (!forecast.length) {
    return (
      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ py: 4 }}>
        No forecast data available
      </Typography>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.5,
        overflowX: 'auto',
        pb: 1,
        '&::-webkit-scrollbar': { height: 4 },
        '&::-webkit-scrollbar-thumb': { borderRadius: 2, bgcolor: 'action.disabled' },
      }}
    >
      {forecast.map((day, index) => (
        <ForecastDay
          key={day.date ?? index}
          day={day}
          isToday={day.date === today || index === 0}
        />
      ))}
    </Box>
  );
}
