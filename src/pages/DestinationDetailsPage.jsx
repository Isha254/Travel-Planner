import { useMemo } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import destinationService from '@/services/destinationService';
import weatherService from '@/services/weatherService';
import { addFavoritePlace, removeFavoritePlace } from '@/redux/thunks';
import { selectIsFavorite } from '@/redux/selectors';
import { ROUTES } from '@/routes';
import {
  DestinationGallery,
  DestinationHeader,
  DestinationSidebar,
  ThingsToDo,
  MapPlaceholder,
  NearbyAttractions,
  HotelsRestaurants,
  DestinationReviews,
} from '@/components/destination';
import { GlassCard } from '@/components/ui';

export default function DestinationDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const destination = useMemo(() => destinationService.getById(id), [id]);
  const weather = useMemo(
    () => (destination ? weatherService.getByCity(destination.city) : null),
    [destination],
  );
  const nearby = useMemo(
    () => (destination ? destinationService.getNearby(destination) : []),
    [destination],
  );

  const isFavorite = useSelector(selectIsFavorite(id));

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavoritePlace(id));
    } else if (destination) {
      dispatch(
        addFavoritePlace({
          id: destination.id,
          name: destination.name,
          country: destination.country,
          city: destination.city,
          image: destination.images?.[0],
          rating: destination.rating,
          price: destination.price,
          temperature: destination.temperature,
          bestSeason: destination.bestSeason,
          savedAt: new Date().toISOString(),
        }),
      );
    }
  };

  if (!destination) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Destination Not Found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          The destination you&apos;re looking for doesn&apos;t exist.
        </Typography>
        <Button component={RouterLink} to={ROUTES.HOME} startIcon={<ArrowBackIcon />}>
          Back to Home
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 4 }}>
      <Button
        component={RouterLink}
        to={ROUTES.HOME}
        startIcon={<ArrowBackIcon />}
        size="small"
        sx={{ mb: 2 }}
      >
        Back to Destinations
      </Button>

      <DestinationGallery images={destination.images} name={destination.name} />

      <DestinationHeader
        destination={destination}
        isFavorite={isFavorite}
        onToggleFavorite={handleToggleFavorite}
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <GlassCard hover={false} sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
              About {destination.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" lineHeight={1.8}>
              {destination.description}
            </Typography>
          </GlassCard>

          <ThingsToDo activities={destination.activities} />
          <HotelsRestaurants
            hotels={destination.hotels}
            restaurants={destination.restaurants}
          />
          <MapPlaceholder
            latitude={destination.latitude}
            longitude={destination.longitude}
            name={destination.name}
          />
          <NearbyAttractions destinations={nearby} currentId={destination.id} />
          <DestinationReviews
            reviews={destination.reviews}
            averageRating={destination.rating}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Box sx={{ position: { lg: 'sticky' }, top: 88 }}>
            <DestinationSidebar destination={destination} weather={weather} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
