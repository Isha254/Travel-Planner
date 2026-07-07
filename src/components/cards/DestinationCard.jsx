import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';
import IconButton from '@mui/material/IconButton';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ThermostatOutlinedIcon from '@mui/icons-material/ThermostatOutlined';
import { GlassCard, CardImage } from '@/components/ui';
import { destinationPath } from '@/routes';
import { formatCurrency } from '@/utils/currency';
import { cardHoverStyle } from '@/styles/mixins';

const MotionCard = motion.create(GlassCard);

/**
 * Destination card for grids and search results.
 */
export default function DestinationCard({ destination, onFavorite }) {
  if (!destination) return null;

  return (
    <MotionCard
      hover={false}
      padding={0}
      component={RouterLink}
      to={destinationPath(destination.id)}
      sx={{
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        display: 'block',
        ...cardHoverStyle,
      }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardImage src={destination.images?.[0]} alt={destination.name} height={200} />
        <Chip
          label={formatCurrency(destination.price)}
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            bgcolor: 'rgba(255,255,255,0.92)',
            fontWeight: 700,
          }}
        />
        <IconButton
          size="small"
          onClick={(e) => {
            e.preventDefault();
            onFavorite?.(destination);
          }}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(255,255,255,0.9)',
            '&:hover': { bgcolor: 'white' },
          }}
          aria-label="Add to favorites"
        >
          <FavoriteBorderIcon fontSize="small" color="primary" />
        </IconButton>
      </Box>

      <Box sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="h6" fontWeight={700} lineHeight={1.3}>
              {destination.name}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.5 }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {destination.city}, {destination.country}
              </Typography>
            </Stack>
          </Box>
          <Stack alignItems="flex-end" spacing={0.25}>
            <Rating value={destination.rating} precision={0.1} readOnly size="small" />
            <Typography variant="caption" color="text.secondary">
              {destination.rating}
            </Typography>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mt: 1.5 }}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <ThermostatOutlinedIcon sx={{ fontSize: 16, color: 'secondary.main' }} />
            <Typography variant="caption" color="text.secondary">
              {destination.temperature}°C
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            Best: {destination.bestSeason}
          </Typography>
        </Stack>
      </Box>
    </MotionCard>
  );
}
