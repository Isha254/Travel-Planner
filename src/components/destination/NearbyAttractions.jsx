import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Rating from '@mui/material/Rating';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { GlassCard } from '@/components/ui';
import { DestinationCard } from '@/components/cards';
import { destinationPath } from '@/routes';
import { formatCurrency } from '@/utils/currency';

/**
 * Nearby destinations in the same country.
 */
export default function NearbyAttractions({ destinations = [], currentId }) {
  const nearby = destinations
    .filter((d) => d.id !== currentId)
    .slice(0, 3);

  if (!nearby.length) return null;

  return (
    <Box sx={{ mb: 3 }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <PlaceOutlinedIcon color="primary" />
        <Typography variant="h6" fontWeight={700}>
          Nearby Attractions
        </Typography>
      </Stack>
      <Grid container spacing={2}>
        {nearby.map((dest) => (
          <Grid key={dest.id} size={{ xs: 12, sm: 4 }}>
            <DestinationCard destination={dest} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

/**
 * Hotels and restaurants listing.
 */
export function HotelsRestaurants({ hotels = [], restaurants = [] }) {
  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <GlassCard hover={false}>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Recommended Hotels
          </Typography>
          <Stack spacing={1.5}>
            {hotels.map((hotel) => (
              <Stack
                key={hotel.name}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}
              >
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {hotel.name}
                  </Typography>
                  <Rating value={hotel.rating} readOnly size="small" precision={0.1} />
                </Box>
                <Typography variant="subtitle2" color="primary" fontWeight={700}>
                  {formatCurrency(hotel.price)}/night
                </Typography>
              </Stack>
            ))}
          </Stack>
        </GlassCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <GlassCard hover={false}>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Top Restaurants
          </Typography>
          <Stack spacing={1.5}>
            {restaurants.map((rest) => (
              <Stack
                key={rest.name}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}
              >
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {rest.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {rest.cuisine}
                  </Typography>
                </Box>
                <Typography variant="caption" fontWeight={600} color="text.secondary">
                  {rest.price}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </GlassCard>
      </Grid>
    </Grid>
  );
}
