import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import { GlassCard } from '@/components/ui';

/**
 * Danger zone — reset all app data to defaults.
 */
export default function DangerZone({ onReset }) {
  return (
    <GlassCard
      hover={false}
      sx={{
        border: '1px solid',
        borderColor: 'error.main',
        bgcolor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(239,68,68,0.08)' : 'rgba(239,68,68,0.04)',
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
        <WarningAmberOutlinedIcon color="error" fontSize="small" />
        <Typography variant="h6" fontWeight={700} color="error.main">
          Danger Zone
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Reset all trips, expenses, favorites, and settings to default mock data.
        This action cannot be undone.
      </Typography>
      <Button variant="outlined" color="error" onClick={onReset}>
        Reset All Data
      </Button>
    </GlassCard>
  );
}
