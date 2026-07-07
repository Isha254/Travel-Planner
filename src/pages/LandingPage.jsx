import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import {
  Hero,
  PopularDestinations,
  TrendingTrips,
  Testimonials,
  Newsletter,
} from '@/components/landing';
import destinationService from '@/services/destinationService';
import tripService from '@/services/tripService';
import { useDebounce } from '@/hooks';
import { searchItems, sortByField } from '@/utils/search';
import { addFavoritePlace } from '@/redux/thunks';
import { destinationPath } from '@/routes';

export default function LandingPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const allDestinations = useMemo(() => destinationService.getAll(), []);
  const allTrips = useMemo(() => tripService.getAll(), []);

  const popularDestinations = useMemo(() => {
    const filtered = searchItems(allDestinations, debouncedSearch, [
      'name',
      'country',
      'city',
    ]);
    return sortByField(filtered, 'rating', 'desc').slice(0, 6);
  }, [allDestinations, debouncedSearch]);

  const trendingTrips = useMemo(
    () =>
      [...allTrips]
        .filter((t) => t.status === 'upcoming')
        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
        .slice(0, 4),
    [allTrips],
  );

  const handleSearch = (query) => {
    const results = searchItems(allDestinations, query, ['name', 'country', 'city']);
    if (results.length > 0) {
      navigate(destinationPath(results[0].id));
    }
  };

  const handleFavorite = (destination) => {
    dispatch(addFavoritePlace(destination));
  };

  return (
    <Box>
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearch={handleSearch}
        destinations={allDestinations}
      />
      <PopularDestinations
        destinations={popularDestinations}
        onFavorite={handleFavorite}
      />
      <TrendingTrips trips={trendingTrips} />
      <Testimonials />
      <Newsletter />
    </Box>
  );
}
