import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import { GlassCard, CardImage } from '@/components/ui';
import { tripPath } from '@/routes';
import { formatCurrency } from '@/utils/currency';
import { formatDate } from '@/utils/date';
import { cardHoverStyle } from '@/styles/mixins';

const statusColors = {
  upcoming: 'primary',
  completed: 'success',
  cancelled: 'error',
};

const MotionCard = motion.create(GlassCard);

/**
 * Trip card for lists and landing page.
 */
export default function TripCard({ trip }) {
  if (!trip) return null;

  return (
    <MotionCard
      hover={false}
      padding={0}
      component={RouterLink}
      to={tripPath(trip.id)}
      sx={{
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        display: 'block',
        ...cardHoverStyle,
      }}
      whileHover={{ y: -6 }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardImage src={trip.image} alt={trip.title} height={160} />
        <Chip
          label={trip.status}
          size="small"
          color={statusColors[trip.status] ?? 'default'}
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            textTransform: 'capitalize',
            fontWeight: 600,
          }}
        />
      </Box>

      <Box sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight={700} noWrap>
          {trip.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {trip.destination}, {trip.country}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 1.5 }}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <CalendarTodayOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {formatDate(trip.startDate, 'MMM D')} – {formatDate(trip.endDate, 'MMM D')}
            </Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <PeopleOutlineOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {trip.travelers}
            </Typography>
          </Stack>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle2" color="primary" fontWeight={700}>
            {formatCurrency(trip.budget)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {trip.transportation}
          </Typography>
        </Stack>
      </Box>
    </MotionCard>
  );
}
