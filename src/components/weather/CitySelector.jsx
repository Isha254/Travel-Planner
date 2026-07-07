import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { getWeatherIcon } from '@/utils/weather';

/**
 * City search/select dropdown for switching active weather.
 */
export default function CitySelector({ cities = [], value, onChange }) {
  const selected = cities.find((c) => c.id === value) ?? null;

  return (
    <Autocomplete
      value={selected}
      onChange={(_, newValue) => onChange(newValue)}
      options={cities}
      getOptionLabel={(option) => `${option.city}, ${option.country}`}
      isOptionEqualToValue={(option, val) => option.id === val.id}
      renderOption={(props, option) => {
        const { key, ...rest } = props;
        return (
          <li key={key} {...rest}>
            <span style={{ marginRight: 8 }}>{getWeatherIcon(option.condition)}</span>
            {option.city}, {option.country}
            <span style={{ marginLeft: 'auto', opacity: 0.6, fontSize: '0.85rem' }}>
              {Math.round(option.temperature)}°C
            </span>
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search city..."
          size="small"
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="start">
                <LocationOnOutlinedIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
          }}
        />
      )}
      sx={{ minWidth: { xs: '100%', sm: 280 } }}
    />
  );
}
