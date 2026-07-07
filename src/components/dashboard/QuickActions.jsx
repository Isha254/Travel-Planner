import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import { ROUTES } from '@/routes';
import { staggerContainer, slideUp } from '@/styles/animations';

const actions = [
  { label: 'Plan Trip', icon: AddCircleOutlineOutlinedIcon, path: ROUTES.PLANNER, color: '#4F46E5' },
  { label: 'My Trips', icon: MapOutlinedIcon, path: ROUTES.TRIPS, color: '#06B6D4' },
  { label: 'Budget', icon: AccountBalanceWalletOutlinedIcon, path: ROUTES.BUDGET, color: '#F97316' },
  { label: 'Weather', icon: WbSunnyOutlinedIcon, path: ROUTES.WEATHER, color: '#10B981' },
  { label: 'Favorites', icon: FavoriteBorderOutlinedIcon, path: ROUTES.FAVORITES, color: '#EC4899' },
];

const MotionBox = motion.create(Box);

/**
 * Interactive quick-action rail with scroll snap.
 */
export default function QuickActions() {
  const [active, setActive] = useState(null);

  return (
    <MotionBox
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      sx={{
        display: 'flex',
        gap: 1.5,
        overflowX: 'auto',
        pb: 1,
        mx: { xs: -0.5, sm: 0 },
        px: { xs: 0.5, sm: 0 },
        scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch',
        '&::-webkit-scrollbar': { height: 6 },
        '&::-webkit-scrollbar-thumb': {
          borderRadius: 3,
          bgcolor: 'action.disabled',
        },
      }}
    >
      {actions.map(({ label, icon: Icon, path, color }) => {
        const isActive = active === label;
        return (
          <MotionBox key={label} variants={slideUp} sx={{ scrollSnapAlign: 'start', flex: '0 0 auto' }}>
            <Box
              component={RouterLink}
              to={path}
              onMouseEnter={() => setActive(label)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(label)}
              onBlur={() => setActive(null)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                color: 'inherit',
                minWidth: { xs: 108, sm: 120 },
                px: 2,
                py: 2,
                borderRadius: 4,
                position: 'relative',
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: isActive ? color : 'divider',
                boxShadow: isActive ? `0 12px 32px ${color}33` : 1,
                transform: isActive ? 'translateY(-6px)' : 'none',
                transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 48,
                  height: 4,
                  borderRadius: '0 0 8px 8px',
                  bgcolor: color,
                  opacity: isActive ? 1 : 0.35,
                  transition: 'opacity 0.25s ease',
                },
                '&:hover': {
                  borderColor: color,
                  transform: 'translateY(-6px)',
                  boxShadow: `0 12px 32px ${color}33`,
                },
              }}
            >
              <motion.div
                animate={isActive ? { scale: 1.12, rotate: -8 } : { scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    bgcolor: `${color}18`,
                    color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon />
                </Box>
              </motion.div>
              <Typography variant="subtitle2" fontWeight={700} color="text.primary" textAlign="center">
                {label}
              </Typography>
            </Box>
          </MotionBox>
        );
      })}
    </MotionBox>
  );
}
