import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Collapse from '@mui/material/Collapse';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import dayjs from 'dayjs';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Interactive travel calendar with month navigation and trip day details.
 */
export default function TravelCalendar({ trips = [] }) {
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);

  const viewDate = useMemo(() => dayjs().add(monthOffset, 'month'), [monthOffset]);
  const daysInMonth = viewDate.daysInMonth();
  const firstDay = viewDate.startOf('month').day();
  const isCurrentMonth = monthOffset === 0;
  const today = dayjs();

  const { tripDates, tripsByDay } = useMemo(() => {
    const dates = new Set();
    const byDay = {};

    trips.forEach((trip) => {
      let current = dayjs(trip.startDate);
      const end = dayjs(trip.endDate);
      while (current.isBefore(end) || current.isSame(end, 'day')) {
        if (current.month() === viewDate.month() && current.year() === viewDate.year()) {
          const day = current.date();
          dates.add(day);
          if (!byDay[day]) byDay[day] = [];
          if (!byDay[day].some((t) => t.id === trip.id)) {
            byDay[day].push(trip);
          }
        }
        current = current.add(1, 'day');
      }
    });

    return { tripDates: dates, tripsByDay: byDay };
  }, [trips, viewDate]);

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const selectedTrips = selectedDay ? tripsByDay[selectedDay] ?? [] : [];

  const handleDayClick = (day) => {
    if (!day) return;
    setSelectedDay((prev) => (prev === day ? null : day));
  };

  return (
    <GlassCard
      hover={false}
      sx={{
        height: '100%',
        transition: 'box-shadow 0.25s ease',
        '&:hover': { boxShadow: 6 },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          Travel Calendar
        </Typography>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <IconButton
            size="small"
            onClick={() => {
              setMonthOffset((m) => m - 1);
              setSelectedDay(null);
            }}
            aria-label="Previous month"
          >
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <Chip label={viewDate.format('MMM YYYY')} size="small" color="primary" variant="outlined" />
          <IconButton
            size="small"
            onClick={() => {
              setMonthOffset((m) => m + 1);
              setSelectedDay(null);
            }}
            aria-label="Next month"
          >
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Stack>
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
          const isToday = isCurrentMonth && day === today.date();
          const hasTrip = day && tripDates.has(day);
          const isSelected = day === selectedDay;

          return (
            <Box
              key={i}
              component={day ? 'button' : 'div'}
              type={day ? 'button' : undefined}
              onClick={() => handleDayClick(day)}
              disabled={!day}
              sx={{
                py: 0.75,
                borderRadius: 1.5,
                fontSize: '0.8125rem',
                fontWeight: isToday || isSelected ? 700 : 400,
                border: 'none',
                cursor: day ? 'pointer' : 'default',
                bgcolor: isSelected
                  ? 'secondary.main'
                  : isToday
                    ? 'primary.main'
                    : hasTrip
                      ? 'primary.light'
                      : 'transparent',
                color: isToday || hasTrip || isSelected ? '#fff' : 'text.primary',
                opacity: day ? 1 : 0,
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                '&:hover': day
                  ? {
                      transform: 'scale(1.08)',
                      boxShadow: 2,
                    }
                  : {},
                '&:disabled': { cursor: 'default' },
              }}
            >
              {day ?? ''}
            </Box>
          );
        })}
      </Box>

      <Collapse in={selectedTrips.length > 0}>
        <Stack spacing={0.75} sx={{ mt: 2, p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}>
          <Typography variant="caption" fontWeight={700} color="text.secondary">
            {viewDate.date(selectedDay).format('MMMM D')} — {selectedTrips.length} trip
            {selectedTrips.length > 1 ? 's' : ''}
          </Typography>
          {selectedTrips.map((trip) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Typography variant="body2" fontWeight={600} noWrap>
                {trip.title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {trip.destination}, {trip.country}
              </Typography>
            </motion.div>
          ))}
        </Stack>
      </Collapse>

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
