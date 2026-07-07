import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { TripForm } from '@/components/trips';
import { createTrip, updateTripById } from '@/redux/thunks';
import { useToast } from '@/context/ToastContext';
import { tripPath } from '@/routes';
import tripService from '@/services/tripService';

export default function TripPlannerPage() {
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const loading = useSelector((state) => state.trips.loading);

  const editTrip = editId ? tripService.getById(editId) : null;
  const isEditing = Boolean(editId && editTrip);

  const handleSubmit = async (data) => {
    try {
      if (isEditing) {
        await dispatch(updateTripById({ id: editId, ...data })).unwrap();
        showToast('Trip updated successfully!');
        navigate(tripPath(editId));
      } else {
        const result = await dispatch(createTrip(data)).unwrap();
        showToast('Trip created successfully!');
        navigate(tripPath(result.id));
      }
    } catch {
      showToast('Failed to save trip. Please try again.', 'error');
    }
  };

  return (
    <Box sx={{ pb: 4, maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h5" fontWeight={800} sx={{ mb: 3, fontFamily: 'var(--font-display)' }}>
        {isEditing ? 'Edit Trip' : 'Trip Planner'}
      </Typography>
      <TripForm
        initialData={editTrip}
        onSubmit={handleSubmit}
        isEditing={isEditing}
        loading={loading}
      />
    </Box>
  );
}
