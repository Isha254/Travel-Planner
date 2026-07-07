import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

/**
 * Maps navigation icon keys to MUI icon components.
 */
export const NAV_ICON_MAP = {
  dashboard: DashboardOutlinedIcon,
  planner: MapOutlinedIcon,
  trips: LuggageOutlinedIcon,
  budget: AccountBalanceWalletOutlinedIcon,
  weather: WbSunnyOutlinedIcon,
  favorites: FavoriteBorderOutlinedIcon,
  settings: SettingsOutlinedIcon,
};

export const getNavIcon = (key) => NAV_ICON_MAP[key] ?? DashboardOutlinedIcon;
