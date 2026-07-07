import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { GradientButton } from '@/components/ui';
import { EXPENSE_CATEGORIES } from '@/data/categories';
import tripService from '@/services/tripService';

const defaultValues = {
  title: '',
  amount: '',
  category: 'food',
  tripId: '',
  date: new Date().toISOString().split('T')[0],
  notes: '',
};

/**
 * Add/edit expense dialog powered by React Hook Form.
 */
export default function ExpenseForm({
  open,
  onClose,
  onSubmit,
  initialData = null,
  loading = false,
}) {
  const trips = tripService.getAll();
  const isEditing = Boolean(initialData?.id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues });

  useEffect(() => {
    if (open) {
      if (initialData) {
        reset({
          title: initialData.title ?? '',
          amount: initialData.amount ?? '',
          category: initialData.category ?? 'food',
          tripId: initialData.tripId ?? '',
          date: initialData.date ? initialData.date.split('T')[0] : defaultValues.date,
          notes: initialData.notes ?? '',
        });
      } else {
        reset(defaultValues);
      }
    }
  }, [open, initialData, reset]);

  const handleFormSubmit = (data) => {
    onSubmit({
      ...data,
      amount: Number(data.amount),
      tripId: data.tripId || null,
      date: new Date(data.date).toISOString(),
      ...(isEditing ? { id: initialData.id } : {}),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogTitle fontWeight={700}>
          {isEditing ? 'Edit Expense' : 'Add Expense'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                {...register('title', { required: 'Title is required' })}
                label="Expense Title"
                fullWidth
                error={Boolean(errors.title)}
                helperText={errors.title?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                {...register('amount', {
                  required: 'Amount is required',
                  min: { value: 0.01, message: 'Amount must be greater than 0' },
                  valueAsNumber: true,
                })}
                label="Amount (USD)"
                type="number"
                fullWidth
                error={Boolean(errors.amount)}
                helperText={errors.amount?.message}
                inputProps={{ min: 0.01, step: 0.01 }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                {...register('category', { required: 'Category is required' })}
                label="Category"
                select
                fullWidth
              >
                {EXPENSE_CATEGORIES.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormLabel sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem', fontWeight: 500, color: 'text.secondary' }}>
                Date
              </FormLabel>
              <TextField
                {...register('date', { required: 'Date is required' })}
                type="date"
                hiddenLabel
                fullWidth
                error={Boolean(errors.date)}
                helperText={errors.date?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField {...register('tripId')} label="Link to Trip (optional)" select fullWidth>
                <MenuItem value="">None</MenuItem>
                {trips.map((trip) => (
                  <MenuItem key={trip.id} value={trip.id}>
                    {trip.title}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                {...register('notes')}
                label="Notes (optional)"
                fullWidth
                multiline
                rows={2}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <GradientButton type="submit" disabled={loading} size="small">
            {loading ? 'Saving...' : isEditing ? 'Update Expense' : 'Add Expense'}
          </GradientButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
