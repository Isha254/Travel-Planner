import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import { ROUTES } from '@/routes';
import { formatCurrency } from '@/utils/currency';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionBox = motion.create(Box);

const stats = [
  {
    key: 'trips',
    label: 'Upcoming Trips',
    icon: FlightTakeoffIcon,
    color: '#4F46E5',
    path: ROUTES.TRIPS,
    getValue: (data) => data.tripCount,
  },
  {
    key: 'budget',
    label: 'Budget Left',
    icon: AccountBalanceWalletOutlinedIcon,
    color: '#F97316',
    path: ROUTES.BUDGET,
    getValue: (data) => formatCurrency(data.remainingBudget),
  },
  {
    key: 'favorites',
    label: 'Saved Places',
    icon: FavoriteBorderOutlinedIcon,
    color: '#EC4899',
    path: ROUTES.FAVORITES,
    getValue: (data) => data.favoritesCount,
  },
  {
    key: 'countries',
    label: 'Countries',
    icon: PublicOutlinedIcon,
    color: '#06B6D4',
    path: ROUTES.TRIPS,
    getValue: (data) => data.countriesCount,
  },
];

/**
 * Interactive KPI strip for the dashboard.
 */
export default function DashboardStats({
  tripCount = 0,
  remainingBudget = 0,
  favoritesCount = 0,
  countriesCount = 0,
}) {
  const data = { tripCount, remainingBudget, favoritesCount, countriesCount };

  return (
    <MotionBox
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        gap: 2,
      }}
    >
      {stats.map(({ key, label, icon: Icon, color, path, getValue }) => (
        <MotionBox key={key} variants={slideUp}>
          <Box
            component={RouterLink}
            to={path}
            sx={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              p: 2,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
                borderColor: color,
                '& .stat-glow': { opacity: 1 },
                '& .stat-icon': { transform: 'scale(1.1) rotate(-6deg)' },
              },
            }}
          >
            <Box
              className="stat-glow"
              sx={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at top right, ${color}22, transparent 65%)`,
                opacity: 0.6,
                transition: 'opacity 0.25s ease',
                pointerEvents: 'none',
              }}
            />
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ position: 'relative' }}>
              <Box
                className="stat-icon"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: `${color}18`,
                  color,
                  transition: 'transform 0.25s ease',
                }}
              >
                <Icon fontSize="small" />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h5" fontWeight={800} lineHeight={1.1} noWrap>
                  {getValue(data)}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  {label}
                </Typography>
              </Box>
            </Stack>
          </Box>
        </MotionBox>
      ))}
    </MotionBox>
  );
}
