import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ProfileForm, PreferencesPanel, DangerZone } from '@/components/settings';
import { ConfirmationDialog } from '@/components/common';
import { GlassCard } from '@/components/ui';
import { selectUserProfile, selectAllSettings } from '@/redux/selectors';
import { updateUserProfile, resetAppData } from '@/redux/thunks';
import { useToast } from '@/context/ToastContext';
import { formatDate } from '@/utils/date';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const profile = useSelector(selectUserProfile);
  const settings = useSelector(selectAllSettings);

  const [saving, setSaving] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleProfileSave = async (data) => {
    setSaving(true);
    try {
      await dispatch(updateUserProfile(data)).unwrap();
      showToast('Profile updated successfully');
    } catch {
      showToast('Failed to update profile', 'error');
    }
    setSaving(false);
  };

  const handleReset = async () => {
    setResetting(true);
    try {
      await dispatch(resetAppData()).unwrap();
      showToast('All data reset to defaults');
      setResetOpen(false);
    } catch {
      showToast('Failed to reset data', 'error');
    }
    setResetting(false);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
          Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your profile and app preferences
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={3}>
            <ProfileForm profile={profile} onSubmit={handleProfileSave} loading={saving} />
            <DangerZone onReset={() => setResetOpen(true)} />
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={3}>
            <PreferencesPanel settings={settings} />

            <GlassCard hover={false}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Account Info
              </Typography>
              <Stack spacing={1.5}>
                {profile.memberSince && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Member since
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {formatDate(profile.memberSince, 'MMM YYYY')}
                    </Typography>
                  </Stack>
                )}
                {profile.tripsCompleted != null && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Trips completed
                    </Typography>
                    <Chip label={profile.tripsCompleted} size="small" color="primary" />
                  </Stack>
                )}
                {profile.countriesVisited != null && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Countries visited
                    </Typography>
                    <Chip label={profile.countriesVisited} size="small" color="secondary" />
                  </Stack>
                )}
              </Stack>
            </GlassCard>
          </Stack>
        </Grid>
      </Grid>

      <ConfirmationDialog
        open={resetOpen}
        title="Reset All Data"
        message="This will permanently reset all trips, expenses, favorites, weather, and settings to default mock data. Are you sure?"
        confirmLabel={resetting ? 'Resetting...' : 'Reset Everything'}
        onConfirm={handleReset}
        onCancel={() => setResetOpen(false)}
      />
    </Box>
  );
}
