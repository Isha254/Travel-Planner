import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { TripCard } from '@/components/cards';
import { EmptyState } from '@/components/common';
import DashboardSectionHeader from './DashboardSectionHeader';
import { ROUTES } from '@/routes';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionBox = motion.create(Box);

/**
 * Upcoming trips carousel for dashboard.
 */
export default function UpcomingTripsSection({ trips = [] }) {
  const upcoming = [...trips]
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, 6);

  return (
    <Box>
      <DashboardSectionHeader
        title="Upcoming Trips"
        subtitle="Your next adventures at a glance"
        action={
          <Button
            component={RouterLink}
            to={ROUTES.TRIPS}
            endIcon={<ArrowForwardIcon />}
            size="small"
            variant="outlined"
          >
            View All
          </Button>
        }
      />

      {upcoming.length === 0 ? (
        <EmptyState
          title="No upcoming trips"
          description="Start planning your next adventure!"
          action={
            <Button component={RouterLink} to={ROUTES.PLANNER} variant="contained">
              Plan a Trip
            </Button>
          }
        />
      ) : (
        <MotionBox
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-40px' }}
          sx={{
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            pb: 1.5,
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            '&::-webkit-scrollbar': { height: 6 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 3,
              bgcolor: 'action.disabled',
            },
          }}
        >
          {upcoming.map((trip) => (
            <MotionBox
              key={trip.id}
              variants={slideUp}
              sx={{
                flex: { xs: '0 0 88%', sm: '0 0 320px', md: '0 0 340px' },
                scrollSnapAlign: 'start',
              }}
            >
              <TripCard trip={trip} />
            </MotionBox>
          ))}
        </MotionBox>
      )}
    </Box>
  );
}
