import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { GradientButton } from '@/components/ui';

/**
 * Dialog to set or update the total travel budget.
 */
export default function SetBudgetDialog({ open, currentTotal = 0, onClose, onSave, loading = false }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { total: '' } });

  useEffect(() => {
    if (open) {
      reset({ total: currentTotal || '' });
    }
  }, [open, currentTotal, reset]);

  const handleFormSubmit = (data) => {
    onSave(Number(data.total));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogTitle fontWeight={700}>Set Total Budget</DialogTitle>
        <DialogContent>
          <TextField
            {...register('total', {
              required: 'Budget amount is required',
              min: { value: 1, message: 'Budget must be at least $1' },
              valueAsNumber: true,
            })}
            label="Total Budget (INR)"
            type="number"
            fullWidth
            autoFocus
            margin="normal"
            error={Boolean(errors.total)}
            helperText={errors.total?.message}
            inputProps={{ min: 1, step: 100 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <GradientButton type="submit" disabled={loading} size="small">
            {loading ? 'Saving...' : 'Save Budget'}
          </GradientButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
