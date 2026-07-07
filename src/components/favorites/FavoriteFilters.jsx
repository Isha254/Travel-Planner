import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import InputAdornment from '@mui/material/InputAdornment';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

export const FAVORITE_SORT_OPTIONS = [
  { value: 'saved-desc', label: 'Recently Saved' },
  { value: 'saved-asc', label: 'Oldest Saved' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'rating-desc', label: 'Highest Rated' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

/**
 * Search, country filter, and sort controls for favorites.
 */
export default function FavoriteFilters({
  search,
  onSearchChange,
  country,
  onCountryChange,
  countries = [],
  sort,
  onSortChange,
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        mb: 2,
      }}
    >
      <TextField
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search favorites..."
        size="small"
        sx={{ flex: 1 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchOutlinedIcon fontSize="small" color="action" />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        value={country}
        onChange={(e) => onCountryChange(e.target.value)}
        label="Country"
        select
        size="small"
        sx={{ minWidth: { sm: 160 } }}
      >
        <MenuItem value="all">All Countries</MenuItem>
        {countries.map((c) => (
          <MenuItem key={c} value={c}>
            {c}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        label="Sort by"
        select
        size="small"
        sx={{ minWidth: { sm: 180 } }}
      >
        {FAVORITE_SORT_OPTIONS.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}
