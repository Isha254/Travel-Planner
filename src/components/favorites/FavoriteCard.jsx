import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ThermostatOutlinedIcon from '@mui/icons-material/ThermostatOutlined';
import { GlassCard, CardImage } from '@/components/ui';
import { destinationPath } from '@/routes';
import { formatCurrency } from '@/utils/currency';
import { formatDate } from '@/utils/date';
import { cardHoverStyle } from '@/styles/mixins';

const MotionCard = motion.create(GlassCard);

/**
 * Favorite destination card with remove action and saved date.
 */
export default function FavoriteCard({ place, onRemove }) {
  if (!place) return null;

  return (
    <MotionCard
      hover={false}
      padding={0}
      component={RouterLink}
      to={destinationPath(place.id)}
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
        <CardImage src={place.image} alt={place.name} height={180} />
        <Chip
          label={formatCurrency(place.price)}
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
            onRemove?.(place.id);
          }}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(255,255,255,0.9)',
            '&:hover': { bgcolor: 'white' },
          }}
          aria-label="Remove from favorites"
        >
          <FavoriteIcon fontSize="small" color="error" />
        </IconButton>
      </Box>

      <Box sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {place.name}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <LocationOnOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary" noWrap>
                {place.city}, {place.country}
              </Typography>
            </Stack>
          </Box>
          <Rating value={place.rating} precision={0.1} readOnly size="small" />
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1.5 }}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <ThermostatOutlinedIcon sx={{ fontSize: 16, color: 'secondary.main' }} />
            <Typography variant="caption" color="text.secondary">
              {place.temperature}°C
            </Typography>
          </Stack>
          {place.savedAt && (
            <Typography variant="caption" color="text.secondary">
              Saved {formatDate(place.savedAt, 'MMM D, YYYY')}
            </Typography>
          )}
        </Stack>
      </Box>
    </MotionCard>
  );
}
