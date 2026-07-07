import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import dayjs from 'dayjs';
import { GlassCard } from '@/components/ui';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Simple travel calendar showing current month with trip highlights.
 */
export default function TravelCalendar({ trips = [] }) {
  const today = dayjs();
  const daysInMonth = today.daysInMonth();
  const firstDay = today.startOf('month').day();

  const tripDates = useMemo(() => {
    const dates = new Set();
    trips.forEach((trip) => {
      let current = dayjs(trip.startDate);
      const end = dayjs(trip.endDate);
      while (current.isBefore(end) || current.isSame(end, 'day')) {
        if (current.month() === today.month()) {
          dates.add(current.date());
        }
        current = current.add(1, 'day');
      }
    });
    return dates;
  }, [trips, today]);

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <GlassCard hover={false}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          Travel Calendar
        </Typography>
        <Chip label={today.format('MMMM YYYY')} size="small" color="primary" variant="outlined" />
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 0.5,
          textAlign: 'center',
        }}
      >
        {WEEKDAYS.map((day) => (
          <Typography key={day} variant="caption" color="text.secondary" fontWeight={600} sx={{ py: 0.5 }}>
            {day}
          </Typography>
        ))}
        {cells.map((day, i) => {
          const isToday = day === today.date();
          const hasTrip = day && tripDates.has(day);
          return (
            <Box
              key={i}
              sx={{
                py: 0.75,
                borderRadius: 1,
                fontSize: '0.8125rem',
                fontWeight: isToday ? 700 : 400,
                bgcolor: isToday ? 'primary.main' : hasTrip ? 'primary.light' : 'transparent',
                color: isToday || hasTrip ? '#fff' : 'text.primary',
              }}
            >
              {day ?? ''}
            </Box>
          );
        })}
      </Box>

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.main' }} />
          <Typography variant="caption" color="text.secondary">Today</Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.light' }} />
          <Typography variant="caption" color="text.secondary">Trip day</Typography>
        </Stack>
      </Stack>
    </GlassCard>
  );
}
