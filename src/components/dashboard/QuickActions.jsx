import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import { GlassCard } from '@/components/ui';
import { ROUTES } from '@/routes';
import { staggerContainer, slideUp } from '@/styles/animations';

const actions = [
  { label: 'Plan Trip', icon: AddCircleOutlineOutlinedIcon, path: ROUTES.PLANNER, color: '#4F46E5' },
  { label: 'My Trips', icon: MapOutlinedIcon, path: ROUTES.TRIPS, color: '#06B6D4' },
  { label: 'Budget', icon: AccountBalanceWalletOutlinedIcon, path: ROUTES.BUDGET, color: '#F97316' },
  { label: 'Weather', icon: WbSunnyOutlinedIcon, path: ROUTES.WEATHER, color: '#10B981' },
  { label: 'Favorites', icon: FavoriteBorderOutlinedIcon, path: ROUTES.FAVORITES, color: '#EC4899' },
];

const MotionGrid = motion.create(Grid);

/**
 * Quick action shortcuts grid.
 */
export default function QuickActions() {
  return (
    <MotionGrid
      container
      spacing={2}
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {actions.map(({ label, icon: Icon, path, color }) => (
        <MotionGrid key={label} size={{ xs: 6, sm: 4, lg: 2 }} variants={slideUp}>
          <GlassCard
            component={RouterLink}
            to={path}
            hover
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              textAlign: 'center',
              py: 2,
              cursor: 'pointer',
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: `${color}18`,
                color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 1,
              }}
            >
              <Icon />
            </Box>
            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
              {label}
            </Typography>
          </GlassCard>
        </MotionGrid>
      ))}
    </MotionGrid>
  );
}
