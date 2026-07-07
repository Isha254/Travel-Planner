import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { GlassCard, GradientButton } from '@/components/ui';

/**
 * Profile edit form for the settings page.
 */
export default function ProfileForm({ profile, onSubmit, loading = false }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      location: '',
      bio: '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        name: profile.name ?? '',
        email: profile.email ?? '',
        phone: profile.phone ?? '',
        location: profile.location ?? '',
        bio: profile.bio ?? '',
      });
    }
  }, [profile, reset]);

  return (
    <GlassCard hover={false}>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <Avatar
          sx={{
            width: 64,
            height: 64,
            bgcolor: 'primary.main',
            fontSize: '1.5rem',
            fontWeight: 700,
          }}
        >
          {profile?.name?.charAt(0) ?? 'T'}
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight={700}>
            Profile
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Update your personal information
          </Typography>
        </Box>
      </Stack>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              {...register('name', { required: 'Name is required' })}
              label="Full Name"
              fullWidth
              error={Boolean(errors.name)}
              helperText={errors.name?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
              })}
              label="Email"
              type="email"
              fullWidth
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField {...register('phone')} label="Phone" fullWidth />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField {...register('location')} label="Location" fullWidth />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              {...register('bio')}
              label="Bio"
              fullWidth
              multiline
              rows={3}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <GradientButton type="submit" disabled={loading || !isDirty} size="small">
              {loading ? 'Saving...' : 'Save Profile'}
            </GradientButton>
          </Grid>
        </Grid>
      </form>
    </GlassCard>
  );
}
