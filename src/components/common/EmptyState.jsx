import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { GlassCard } from '@/components/ui';

/**
 * Centered empty state for lists and sections.
 */
export default function EmptyState({ title, description, action, icon }) {
  return (
    <GlassCard
      hover={false}
      sx={{
        py: 6,
        px: 3,
        textAlign: 'center',
      }}
    >
      {icon && (
        <Box sx={{ fontSize: '3rem', mb: 2, opacity: 0.6 }}>
          {icon}
        </Box>
      )}
      {title && (
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {title}
        </Typography>
      )}
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: action ? 3 : 0, maxWidth: 400, mx: 'auto' }}>
          {description}
        </Typography>
      )}
      {action}
    </GlassCard>
  );
}
