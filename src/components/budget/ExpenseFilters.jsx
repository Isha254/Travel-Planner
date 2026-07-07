import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import InputAdornment from '@mui/material/InputAdornment';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { EXPENSE_CATEGORIES } from '@/data/categories';

export const EXPENSE_SORT_OPTIONS = [
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
  { value: 'amount-desc', label: 'Amount: High to Low' },
  { value: 'amount-asc', label: 'Amount: Low to High' },
  { value: 'title', label: 'Title A–Z' },
];

/**
 * Search, category, and sort filters for expense list.
 */
export default function ExpenseFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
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
        placeholder="Search expenses..."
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
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        label="Category"
        select
        size="small"
        sx={{ minWidth: { sm: 150 } }}
      >
        <MenuItem value="all">All Categories</MenuItem>
        {EXPENSE_CATEGORIES.map((cat) => (
          <MenuItem key={cat.id} value={cat.id}>
            {cat.label}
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
        {EXPENSE_SORT_OPTIONS.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}
