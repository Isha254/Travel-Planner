import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import { GlassCard } from '@/components/ui';

/**
 * Activities / things to do list.
 */
export default function ThingsToDo({ activities = [] }) {
  return (
    <GlassCard hover={false} sx={{ mb: 3 }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <ExploreOutlinedIcon color="primary" />
        <Typography variant="h6" fontWeight={700}>
          Things To Do
        </Typography>
      </Stack>
      <Stack direction="row" flexWrap="wrap" gap={1}>
        {activities.map((activity) => (
          <Chip
            key={activity}
            label={activity}
            variant="outlined"
            color="primary"
            sx={{ fontWeight: 500 }}
          />
        ))}
      </Stack>
      {activities.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No activities listed for this destination.
        </Typography>
      )}
    </GlassCard>
  );
}
