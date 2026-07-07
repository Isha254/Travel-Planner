import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import dayjs from 'dayjs';
import { GlassCard, GradientButton } from '@/components/ui';
import destinationService from '@/services/destinationService';
import { TRIP_STATUS } from '@/data/categories';

const TRANSPORT_OPTIONS = ['Flight', 'Train', 'Car Rental', 'Bus', 'Cruise', 'Other'];

const defaultValues = {
  title: '',
  destinationId: '',
  startDate: '',
  endDate: '',
  travelers: 1,
  budget: '',
  transportation: 'Flight',
  hotel: '',
  notes: '',
  activities: '',
  status: TRIP_STATUS.UPCOMING,
};

/**
 * Trip create/edit form powered by React Hook Form.
 */
export default function TripForm({ initialData, onSubmit, isEditing = false, loading = false }) {
  const destinations = destinationService.getAll();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({ defaultValues });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title ?? '',
        destinationId: initialData.destinationId ?? '',
        startDate: initialData.startDate ?? '',
        endDate: initialData.endDate ?? '',
        travelers: initialData.travelers ?? 1,
        budget: initialData.budget ?? '',
        transportation: initialData.transportation ?? 'Flight',
        hotel: initialData.hotel ?? '',
        notes: initialData.notes ?? '',
        activities: Array.isArray(initialData.activities)
          ? initialData.activities.join(', ')
          : '',
        status: initialData.status ?? TRIP_STATUS.UPCOMING,
      });
    }
  }, [initialData, reset]);

  const destinationId = watch('destinationId');
  const selectedDest = destinations.find((d) => d.id === destinationId);

  const handleFormSubmit = (data) => {
    const dest = destinations.find((d) => d.id === data.destinationId);
    onSubmit({
      ...data,
      travelers: Number(data.travelers),
      budget: Number(data.budget),
      destination: dest?.name ?? data.destination,
      country: dest?.country ?? data.country,
      image: dest?.images?.[0] ?? data.image,
      activities: data.activities
        ? data.activities.split(',').map((a) => a.trim()).filter(Boolean)
        : [],
    });
  };

  return (
    <GlassCard hover={false} solid component="form" onSubmit={handleSubmit(handleFormSubmit)}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
        {isEditing ? 'Edit Trip' : 'Create New Trip'}
      </Typography>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Trip Title"
            {...register('title', { required: 'Title is required' })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            select
            label="Destination"
            {...register('destinationId', { required: 'Destination is required' })}
            error={!!errors.destinationId}
            helperText={errors.destinationId?.message}
          >
            {destinations.map((d) => (
              <MenuItem key={d.id} value={d.id}>
                {d.name}, {d.country}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {selectedDest && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ height: '100%' }}>
              <Chip label={selectedDest.country} size="small" color="primary" variant="outlined" />
              <Chip label={`From $${selectedDest.price}`} size="small" />
            </Stack>
          </Grid>
        )}

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormLabel sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem', fontWeight: 500, color: 'text.secondary' }}>
            Start Date
          </FormLabel>
          <TextField
            fullWidth
            type="date"
            hiddenLabel
            {...register('startDate', { required: 'Start date is required' })}
            error={!!errors.startDate}
            helperText={errors.startDate?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormLabel sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem', fontWeight: 500, color: 'text.secondary' }}>
            End Date
          </FormLabel>
          <TextField
            fullWidth
            type="date"
            hiddenLabel
            {...register('endDate', {
              required: 'End date is required',
              validate: (val) => {
                const start = watch('startDate');
                if (start && val && dayjs(val).isBefore(dayjs(start))) {
                  return 'End date must be after start date';
                }
                return true;
              },
            })}
            error={!!errors.endDate}
            helperText={errors.endDate?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            type="number"
            label="Travelers"
            inputProps={{ min: 1, max: 20 }}
            {...register('travelers', { required: true, min: 1 })}
            error={!!errors.travelers}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            type="number"
            label="Budget ($)"
            inputProps={{ min: 0 }}
            {...register('budget', { required: 'Budget is required', min: 0 })}
            error={!!errors.budget}
            helperText={errors.budget?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            select
            label="Transportation"
            {...register('transportation')}
          >
            {TRANSPORT_OPTIONS.map((opt) => (
              <MenuItem key={opt} value={opt}>{opt}</MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Hotel" {...register('hotel')} />
        </Grid>

        {isEditing && (
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth select label="Status" {...register('status')}>
              {Object.values(TRIP_STATUS).map((s) => (
                <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>
                  {s}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        )}

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Activities"
            placeholder="Sunset Sailing, Wine Tour, Museum Visit"
            helperText="Separate activities with commas"
            {...register('activities')}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Notes"
            placeholder="Special requests, reminders..."
            {...register('notes')}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <GradientButton type="submit" disabled={loading}>
              {isEditing ? 'Update Trip' : 'Save Trip'}
            </GradientButton>
          </Box>
        </Grid>
      </Grid>
    </GlassCard>
  );
}
