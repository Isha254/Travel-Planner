import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

/**
 * Reusable section heading for landing page blocks.
 */
export default function SectionHeading({ overline, title, subtitle, align = 'center' }) {
  return (
    <Box sx={{ textAlign: align, mb: { xs: 4, md: 5 } }}>
      {overline && (
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 2 }}>
          {overline}
        </Typography>
      )}
      <Typography
        variant="h3"
        fontWeight={800}
        sx={{
          fontFamily: 'var(--font-display)',
          mt: 0.5,
          fontSize: { xs: '1.75rem', md: '2.25rem' },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mt: 1.5, maxWidth: 560, mx: align === 'center' ? 'auto' : 0 }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
