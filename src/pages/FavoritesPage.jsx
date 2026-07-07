import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { FavoriteFilters, FavoriteStats, FavoriteGrid } from '@/components/favorites';
import { ConfirmationDialog } from '@/components/common';
import { GlassCard } from '@/components/ui';
import { selectAllFavorites } from '@/redux/selectors';
import { removeFavoritePlace } from '@/redux/thunks';
import { useDebounce } from '@/hooks';
import { useToast } from '@/context/ToastContext';
import { searchItems } from '@/utils/search';

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const favorites = useSelector(selectAllFavorites);

  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('all');
  const [sort, setSort] = useState('saved-desc');
  const [removeId, setRemoveId] = useState(null);

  const debouncedSearch = useDebounce(search, 300);

  const countries = useMemo(
    () => [...new Set(favorites.map((f) => f.country))].sort(),
    [favorites],
  );

  const filteredFavorites = useMemo(() => {
    let result = [...favorites];

    if (country !== 'all') {
      result = result.filter((f) => f.country === country);
    }

    if (debouncedSearch.trim()) {
      result = searchItems(result, debouncedSearch, ['name', 'country', 'city', 'bestSeason']);
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'saved-asc':
          return new Date(a.savedAt) - new Date(b.savedAt);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating-desc':
          return b.rating - a.rating;
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'saved-desc':
        default:
          return new Date(b.savedAt) - new Date(a.savedAt);
      }
    });

    return result;
  }, [favorites, country, debouncedSearch, sort]);

  const avgRating = useMemo(() => {
    if (!favorites.length) return 0;
    return favorites.reduce((sum, f) => sum + (f.rating ?? 0), 0) / favorites.length;
  }, [favorites]);

  const handleRemove = async () => {
    if (!removeId) return;
    const place = favorites.find((f) => f.id === removeId);
    try {
      await dispatch(removeFavoritePlace(removeId)).unwrap();
      showToast(`${place?.name ?? 'Place'} removed from favorites`);
    } catch {
      showToast('Failed to remove favorite', 'error');
    }
    setRemoveId(null);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
            Favorite Places
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {favorites.length} saved destination{favorites.length !== 1 ? 's' : ''}
          </Typography>
        </Box>
      </Stack>

      <FavoriteStats
        count={favorites.length}
        countries={countries.length}
        avgRating={avgRating}
      />

      <GlassCard hover={false}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            Your Collection
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {filteredFavorites.length} of {favorites.length} shown
          </Typography>
        </Stack>

        <FavoriteFilters
          search={search}
          onSearchChange={setSearch}
          country={country}
          onCountryChange={setCountry}
          countries={countries}
          sort={sort}
          onSortChange={setSort}
        />

        <FavoriteGrid
          favorites={filteredFavorites}
          onRemove={setRemoveId}
        />
      </GlassCard>

      <ConfirmationDialog
        open={Boolean(removeId)}
        title="Remove Favorite"
        message="Remove this destination from your favorites? You can always save it again later."
        confirmLabel="Remove"
        onConfirm={handleRemove}
        onCancel={() => setRemoveId(null)}
      />
    </Box>
  );
}
