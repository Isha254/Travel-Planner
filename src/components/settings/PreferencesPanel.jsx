import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { GlassCard } from '@/components/ui';
import { useThemeMode } from '@/hooks';
import { setNotifications, setCurrency, setLanguage } from '@/redux/slices/themeSlice';
import { saveSettings } from '@/redux/thunks';
import { useDispatch } from 'react-redux';

const CURRENCIES = [
  { value: 'USD', label: 'USD — US Dollar' },
  { value: 'EUR', label: 'EUR — Euro' },
  { value: 'GBP', label: 'GBP — British Pound' },
  { value: 'INR', label: 'INR — Indian Rupee' },
  { value: 'JPY', label: 'JPY — Japanese Yen' },
];

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'hi', label: 'Hindi' },
];

/**
 * App preferences — theme, notifications, currency, language.
 */
export default function PreferencesPanel({ settings }) {
  const dispatch = useDispatch();
  const { mode, setMode } = useThemeMode();

  const handleThemeChange = (_, newMode) => {
    if (newMode) setMode(newMode);
  };

  const handleNotifications = (e) => {
    const value = e.target.checked;
    dispatch(setNotifications(value));
    dispatch(saveSettings({ notifications: value }));
  };

  const handleCurrency = (e) => {
    const value = e.target.value;
    dispatch(setCurrency(value));
    dispatch(saveSettings({ currency: value }));
  };

  const handleLanguage = (e) => {
    const value = e.target.value;
    dispatch(setLanguage(value));
    dispatch(saveSettings({ language: value }));
  };

  return (
    <GlassCard hover={false}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
        Preferences
      </Typography>

      <Stack spacing={3}>
        <Box>
          <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
            Theme
          </Typography>
          <ToggleButtonGroup
            value={mode}
            exclusive
            onChange={handleThemeChange}
            size="small"
          >
            <ToggleButton value="light" aria-label="Light mode">
              <LightModeOutlinedIcon sx={{ mr: 1, fontSize: 18 }} />
              Light
            </ToggleButton>
            <ToggleButton value="dark" aria-label="Dark mode">
              <DarkModeOutlinedIcon sx={{ mr: 1, fontSize: 18 }} />
              Dark
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              Notifications
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Receive trip reminders and updates
            </Typography>
          </Box>
          <Switch
            checked={settings.notifications}
            onChange={handleNotifications}
            color="primary"
          />
        </Stack>

        <TextField
          value={settings.currency}
          onChange={handleCurrency}
          label="Currency"
          select
          fullWidth
          size="small"
        >
          {CURRENCIES.map((c) => (
            <MenuItem key={c.value} value={c.value}>
              {c.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          value={settings.language}
          onChange={handleLanguage}
          label="Language"
          select
          fullWidth
          size="small"
        >
          {LANGUAGES.map((l) => (
            <MenuItem key={l.value} value={l.value}>
              {l.label}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
    </GlassCard>
  );
}
