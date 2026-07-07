import Grid from '@mui/material/Grid';
import FavoriteCard from './FavoriteCard';
import { EmptyState } from '@/components/common';
import { GradientButton } from '@/components/ui';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES } from '@/routes';

/**
 * Responsive grid of favorite destination cards.
 */
export default function FavoriteGrid({ favorites = [], onRemove }) {
  if (favorites.length === 0) {
    return (
      <EmptyState
        title="No favorites found"
        description="Try adjusting your search or filters, or explore destinations to save some."
        action={
          <GradientButton component={RouterLink} to={ROUTES.HOME} size="small">
            Explore Destinations
          </GradientButton>
        }
      />
    );
  }

  return (
    <Grid container spacing={3}>
      {favorites.map((place) => (
        <Grid key={place.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <FavoriteCard place={place} onRemove={onRemove} />
        </Grid>
      ))}
    </Grid>
  );
}
