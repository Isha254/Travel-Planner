import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

/**
 * Section heading with gradient accent bar.
 */
export default function DashboardSectionHeader({ title, subtitle, action }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', sm: 'center' }}
      spacing={1}
      sx={{ mb: 2 }}
    >
      <Box>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 4,
              height: 28,
              borderRadius: 2,
              background: 'var(--gradient-primary)',
              flexShrink: 0,
            }}
          />
          <Typography variant="h6" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
            {title}
          </Typography>
        </Stack>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, ml: 3.25 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Stack>
  );
}
