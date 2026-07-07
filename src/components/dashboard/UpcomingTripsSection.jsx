import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { TripCard } from '@/components/cards';
import { EmptyState } from '@/components/common';
import { ROUTES } from '@/routes';

/**
 * Upcoming trips section for dashboard.
 */
export default function UpcomingTripsSection({ trips = [] }) {
  const upcoming = [...trips]
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, 3);

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography component="span" variant="h6" fontWeight={700}>
          Upcoming Trips
        </Typography>
        <Button
          component={RouterLink}
          to={ROUTES.TRIPS}
          endIcon={<ArrowForwardIcon />}
          size="small"
        >
          View All
        </Button>
      </Stack>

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
        <Grid container spacing={2}>
          {upcoming.map((trip) => (
            <Grid key={trip.id} size={{ xs: 12, md: 4 }}>
              <TripCard trip={trip} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
