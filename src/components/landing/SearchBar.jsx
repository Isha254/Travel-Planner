import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';

/**
 * Standalone search bar component.
 */
export default function SearchBar({
  value,
  onChange,
  onSearch,
  placeholder = 'Search destinations...',
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch?.(value);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'center',
        px: 2,
        borderRadius: 2,
        border: 1,
        borderColor: 'divider',
      }}
    >
      <InputBase
        fullWidth
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={handleKeyDown}
        inputProps={{ 'aria-label': 'Search destinations' }}
      />
      <IconButton onClick={() => onSearch?.(value)} aria-label="Search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}
