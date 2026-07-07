import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { Link as RouterLink } from 'react-router-dom';
import { GradientHeading, GradientButton, ThemeToggle } from '@/components/ui';
import { ROUTES } from '@/routes';
import { APP_NAME } from '@/data/app';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

/**
 * Placeholder page wrapper used until individual pages are built.
 */
export default function PlaceholderPage({ title, description, showNav = true }) {
  return (
    <Box
      sx={{
        minHeight: showNav ? '80vh' : '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        p: 4,
        textAlign: 'center',
      }}
    >
      {showNav && (
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ position: 'absolute', top: 16, left: 16, right: 16 }}
        >
          <Stack direction="row" alignItems="center" spacing={1} component={RouterLink} to={ROUTES.HOME}>
            <FlightTakeoffIcon color="primary" />
            <GradientHeading variant="h6" component="span">
              {APP_NAME}
            </GradientHeading>
          </Stack>
          <ThemeToggle />
        </Stack>
      )}

      <Chip label="Coming Soon" size="small" color="primary" variant="outlined" />
      <GradientHeading variant="h3">{title}</GradientHeading>
      {description && (
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480 }}>
          {description}
        </Typography>
      )}
      <GradientButton component={RouterLink} to={ROUTES.DASHBOARD} sx={{ mt: 1 }}>
        Go to Dashboard
      </GradientButton>
    </Box>
  );
}
