import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Rating from '@mui/material/Rating';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { GlassCard } from '@/components/ui';
import { EmptyState } from '@/components/common';
import { ROUTES, destinationPath } from '@/routes';
import { formatCurrency } from '@/utils/currency';

/**
 * Favorite places horizontal strip for dashboard.
 */
export default function FavoritePlacesSection({ favorites = [] }) {
  const items = favorites.slice(0, 5);

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          Favorite Places
        </Typography>
        <Button
          component={RouterLink}
          to={ROUTES.FAVORITES}
          endIcon={<ArrowForwardIcon />}
          size="small"
        >
          View All
        </Button>
      </Stack>

      {items.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          description="Save destinations from the landing page or explore new places."
        />
      ) : (
        <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 1 }}>
          {items.map((place) => (
            <GlassCard
              key={place.id}
              component={RouterLink}
              to={destinationPath(place.id)}
              hover
              sx={{
                minWidth: 180,
                textDecoration: 'none',
                color: 'inherit',
                p: 2,
              }}
            >
              <Avatar
                src={place.image}
                variant="rounded"
                sx={{ width: '100%', height: 80, mb: 1.5, borderRadius: 2 }}
              />
              <Typography variant="subtitle2" fontWeight={700} noWrap>
                {place.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {place.country}
              </Typography>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1 }}>
                <Rating value={place.rating} readOnly size="small" precision={0.1} />
                <Typography variant="caption" color="primary" fontWeight={600}>
                  {formatCurrency(place.price)}
                </Typography>
              </Stack>
            </GlassCard>
          ))}
        </Stack>
      )}
    </Box>
  );
}
