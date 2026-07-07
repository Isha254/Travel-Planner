import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';
import IconButton from '@mui/material/IconButton';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ThermostatOutlinedIcon from '@mui/icons-material/ThermostatOutlined';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { GradientButton } from '@/components/ui';
import { formatCurrency } from '@/utils/currency';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES } from '@/routes';

/**
 * Destination header with meta info and actions.
 */
export default function DestinationHeader({
  destination,
  isFavorite,
  onToggleFavorite,
}) {
  if (!destination) return null;

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', md: 'center' }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <Box>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <Chip label={destination.country} size="small" color="primary" variant="outlined" />
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Rating value={destination.rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2" fontWeight={600}>
              {destination.rating}
            </Typography>
          </Stack>
        </Stack>
        <Typography variant="h3" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
          {destination.name}
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <LocationOnOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {destination.city}, {destination.country}
            </Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <CalendarMonthOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              Best: {destination.bestSeason}
            </Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <ThermostatOutlinedIcon sx={{ fontSize: 18, color: 'secondary.main' }} />
            <Typography variant="body2" color="text.secondary">
              {destination.temperature}°C avg
            </Typography>
          </Stack>
        </Stack>
      </Box>

      <Stack direction="row" spacing={1.5} alignItems="center">
        <Chip label={`From ${formatCurrency(destination.price)}`} color="primary" />
        <IconButton
          onClick={onToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          sx={{
            border: 1,
            borderColor: 'divider',
            color: isFavorite ? 'error.main' : 'text.secondary',
          }}
        >
          {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <GradientButton component={RouterLink} to={ROUTES.PLANNER} size="small">
          Plan Trip
        </GradientButton>
      </Stack>
    </Stack>
  );
}
