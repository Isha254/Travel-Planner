import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';
import { GlassCard, GradientButton } from '@/components/ui';
import {
  CitySelector,
  CurrentWeather,
  WeatherDetails,
  ForecastRow,
  WeatherCityGrid,
} from '@/components/weather';
import { Loader } from '@/components/common';
import {
  selectCurrentWeather,
  selectWeatherForecast,
  selectAllWeather,
  selectWeatherLoading,
} from '@/redux/selectors';
import { setActiveWeather, fetchWeatherData } from '@/redux/thunks';
import { useToast } from '@/context/ToastContext';

export default function WeatherPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const current = useSelector(selectCurrentWeather);
  const forecast = useSelector(selectWeatherForecast);
  const allWeather = useSelector(selectAllWeather);
  const loading = useSelector(selectWeatherLoading);

  const handleCityChange = (city) => {
    if (!city) return;
    dispatch(setActiveWeather(city));
    showToast(`Showing weather for ${city.city}`);
  };

  const handleRefresh = async () => {
    try {
      const data = await dispatch(fetchWeatherData()).unwrap();
      const refreshed = data.find((w) => w.id === current?.id) ?? data[0];
      if (refreshed) {
        dispatch(setActiveWeather(refreshed));
      }
      showToast('Weather data refreshed');
    } catch {
      showToast('Failed to refresh weather', 'error');
    }
  };

  if (loading && !current) {
    return <Loader />;
  }

  return (
    <Box sx={{ pb: 4 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
          Weather Forecast
        </Typography>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <CitySelector
            cities={allWeather}
            value={current?.id}
            onChange={handleCityChange}
          />
          <GradientButton
            size="small"
            startIcon={<RefreshOutlinedIcon />}
            onClick={handleRefresh}
            sx={{ flexShrink: 0 }}
          >
            Refresh
          </GradientButton>
        </Stack>
      </Stack>

      {current ? (
        <>
          <Box sx={{ mb: 3 }}>
            <CurrentWeather weather={current} />
          </Box>

          <Box sx={{ mb: 4 }}>
            <WeatherDetails weather={current} />
          </Box>

          <GlassCard hover={false} sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              7-Day Forecast — {current.city}
            </Typography>
            <ForecastRow forecast={forecast} />
          </GlassCard>
        </>
      ) : (
        <GlassCard hover={false} sx={{ py: 6, textAlign: 'center', mb: 4 }}>
          <Typography color="text.secondary">
            Select a city below to view weather details.
          </Typography>
        </GlassCard>
      )}

      <Box>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          All Tracked Cities
        </Typography>
        <WeatherCityGrid
          cities={allWeather}
          activeId={current?.id}
          onSelect={handleCityChange}
        />
      </Box>
    </Box>
  );
}
