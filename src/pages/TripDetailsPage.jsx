import { useMemo } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import DirectionsTransitOutlinedIcon from '@mui/icons-material/DirectionsTransitOutlined';
import HotelOutlinedIcon from '@mui/icons-material/HotelOutlined';
import { GlassCard, GradientButton } from '@/components/ui';
import { ConfirmationDialog } from '@/components/common';
import { deleteTripById } from '@/redux/thunks';
import { useToast } from '@/context/ToastContext';
import { ROUTES } from '@/routes';
import tripService from '@/services/tripService';
import { formatCurrency } from '@/utils/currency';
import { formatDate, daysBetween } from '@/utils/date';

const statusColors = {
  upcoming: 'primary',
  completed: 'success',
  cancelled: 'error',
};

export default function TripDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const trip = useMemo(() => tripService.getById(id), [id]);

  const handleDelete = async () => {
    try {
      await dispatch(deleteTripById(id)).unwrap();
      showToast('Trip deleted successfully');
      navigate(ROUTES.TRIPS);
    } catch {
      showToast('Failed to delete trip', 'error');
    }
    setConfirmDelete(false);
  };

  if (!trip) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Trip Not Found
        </Typography>
        <Button component={RouterLink} to={ROUTES.TRIPS} startIcon={<ArrowBackIcon />}>
          Back to My Trips
        </Button>
      </Box>
    );
  }

  const duration = daysBetween(trip.startDate, trip.endDate);

  return (
    <Box sx={{ pb: 4 }}>
      <Button
        component={RouterLink}
        to={ROUTES.TRIPS}
        startIcon={<ArrowBackIcon />}
        size="small"
        sx={{ mb: 2 }}
      >
        Back to My Trips
      </Button>

      <Box
        sx={{
          height: { xs: 220, md: 320 },
          borderRadius: 3,
          overflow: 'hidden',
          mb: 3,
          position: 'relative',
        }}
      >
        <img
          src={trip.image}
          alt={trip.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Chip
          label={trip.status}
          color={statusColors[trip.status] ?? 'default'}
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            textTransform: 'capitalize',
            fontWeight: 600,
          }}
        />
      </Box>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
            {trip.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {trip.destination}, {trip.country}
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button
            component={RouterLink}
            to={`${ROUTES.PLANNER}?edit=${trip.id}`}
            variant="outlined"
            startIcon={<EditOutlinedIcon />}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteOutlinedIcon />}
            onClick={() => setConfirmDelete(true)}
          >
            Delete
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <GlassCard hover={false} sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Trip Details
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CalendarTodayOutlinedIcon color="primary" fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Duration</Typography>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {duration} days
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <PeopleOutlineOutlinedIcon color="primary" fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Travelers</Typography>
                    <Typography variant="subtitle2" fontWeight={600}>{trip.travelers}</Typography>
                  </Box>
                </Stack>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <DirectionsTransitOutlinedIcon color="primary" fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Transport</Typography>
                    <Typography variant="subtitle2" fontWeight={600}>{trip.transportation}</Typography>
                  </Box>
                </Stack>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <HotelOutlinedIcon color="primary" fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Hotel</Typography>
                    <Typography variant="subtitle2" fontWeight={600} noWrap>{trip.hotel}</Typography>
                  </Box>
                </Stack>
              </Grid>
            </Grid>

            <Divider sx={{ my: 2 }} />

            <Stack direction="row" spacing={4}>
              <Box>
                <Typography variant="caption" color="text.secondary">Start Date</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatDate(trip.startDate, 'MMMM D, YYYY')}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">End Date</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatDate(trip.endDate, 'MMMM D, YYYY')}
                </Typography>
              </Box>
            </Stack>
          </GlassCard>

          {trip.activities?.length > 0 && (
            <GlassCard hover={false} sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
                Activities
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                {trip.activities.map((a) => (
                  <Chip key={a} label={a} color="primary" variant="outlined" />
                ))}
              </Stack>
            </GlassCard>
          )}

          {trip.notes && (
            <GlassCard hover={false}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                Notes
              </Typography>
              <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                {trip.notes}
              </Typography>
            </GlassCard>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <GlassCard hover={false}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Budget
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                <Typography variant="caption" color="text.secondary">Total Budget</Typography>
                <Typography variant="h5" fontWeight={800} color="primary">
                  {formatCurrency(trip.budget)}
                </Typography>
              </Box>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                <Typography variant="caption" color="text.secondary">Spent</Typography>
                <Typography variant="h6" fontWeight={700} color="warning.main">
                  {formatCurrency(trip.spent ?? 0)}
                </Typography>
              </Box>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                <Typography variant="caption" color="text.secondary">Remaining</Typography>
                <Typography variant="h6" fontWeight={700} color="success.main">
                  {formatCurrency((trip.budget ?? 0) - (trip.spent ?? 0))}
                </Typography>
              </Box>
            </Stack>
            <GradientButton
              component={RouterLink}
              to={ROUTES.BUDGET}
              fullWidth
              sx={{ mt: 2 }}
              size="small"
            >
              Manage Budget
            </GradientButton>
          </GlassCard>
        </Grid>
      </Grid>

      <ConfirmationDialog
        open={confirmDelete}
        title="Delete Trip"
        message={`Are you sure you want to delete "${trip.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </Box>
  );
}
