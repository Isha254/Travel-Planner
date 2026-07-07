import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { TripCard } from '@/components/cards';
import { TripStatusTabs } from '@/components/trips';
import { EmptyState, ConfirmationDialog } from '@/components/common';
import { GradientButton } from '@/components/ui';
import {
  selectUpcomingTrips,
  selectCompletedTrips,
  selectCancelledTrips,
} from '@/redux/selectors';
import { deleteTripById } from '@/redux/thunks';
import { useToast } from '@/context/ToastContext';
import { ROUTES } from '@/routes';
import { TRIP_STATUS } from '@/data/categories';

export default function MyTripsPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const [tab, setTab] = useState(TRIP_STATUS.UPCOMING);
  const [deleteId, setDeleteId] = useState(null);

  const upcoming = useSelector(selectUpcomingTrips);
  const completed = useSelector(selectCompletedTrips);
  const cancelled = useSelector(selectCancelledTrips);

  const tripsMap = {
    [TRIP_STATUS.UPCOMING]: upcoming,
    [TRIP_STATUS.COMPLETED]: completed,
    [TRIP_STATUS.CANCELLED]: cancelled,
  };

  const counts = {
    upcoming: upcoming.length,
    completed: completed.length,
    cancelled: cancelled.length,
  };

  const activeTrips = tripsMap[tab] ?? [];

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await dispatch(deleteTripById(deleteId)).unwrap();
      showToast('Trip deleted successfully');
    } catch {
      showToast('Failed to delete trip', 'error');
    }
    setDeleteId(null);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
          My Trips
        </Typography>
        <GradientButton component={RouterLink} to={ROUTES.PLANNER} startIcon={<AddIcon />} size="small">
          New Trip
        </GradientButton>
      </Stack>

      <TripStatusTabs value={tab} onChange={setTab} counts={counts} />

      {activeTrips.length === 0 ? (
        <EmptyState
          title={`No ${tab} trips`}
          description={
            tab === TRIP_STATUS.UPCOMING
              ? 'Start planning your next adventure!'
              : `You don't have any ${tab} trips yet.`
          }
          action={
            tab === TRIP_STATUS.UPCOMING ? (
              <GradientButton component={RouterLink} to={ROUTES.PLANNER}>
                Plan a Trip
              </GradientButton>
            ) : null
          }
        />
      ) : (
        <Grid container spacing={3}>
          {activeTrips.map((trip) => (
            <Grid key={trip.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Box sx={{ position: 'relative' }}>
                <TripCard trip={trip} />
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{ position: 'absolute', top: 12, right: 12 }}
                >
                  <IconButton
                    component={RouterLink}
                    to={`${ROUTES.PLANNER}?edit=${trip.id}`}
                    size="small"
                    sx={{ bgcolor: 'rgba(255,255,255,0.9)', '&:hover': { bgcolor: 'white' } }}
                    aria-label="Edit trip"
                  >
                    <EditOutlinedIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => setDeleteId(trip.id)}
                    sx={{ bgcolor: 'rgba(255,255,255,0.9)', '&:hover': { bgcolor: 'white' } }}
                    aria-label="Delete trip"
                  >
                    <DeleteOutlinedIcon fontSize="small" color="error" />
                  </IconButton>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      <ConfirmationDialog
        open={Boolean(deleteId)}
        title="Delete Trip"
        message="Are you sure you want to delete this trip? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
}
