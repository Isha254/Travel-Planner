import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import { ThemeToggle, GradientHeading, GradientButton } from '@/components/ui';
import { ROUTES } from '@/routes';
import { APP_NAME } from '@/data/app';
import { getPageTitle } from '@/routes/routeConfig';
import { useLayout } from '@/context';
import { NAVBAR_HEIGHT } from '@/layouts/constants';
import { glassStyle } from '@/styles/mixins';
import { useThemeMode } from '@/hooks';
import { useToast } from '@/context/ToastContext';
import { scrollToHash } from '@/utils/scroll';

const MotionAppBar = motion.create(AppBar);

const LANDING_LINKS = [
  { label: 'Destinations', hash: '#destinations' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
];

const landingSectionLink = (hash) => ({ pathname: ROUTES.HOME, hash });

const handleLandingSectionClick = (hash) => (event) => {
  if (window.location.pathname === ROUTES.HOME) {
    event.preventDefault();
    window.history.pushState(null, '', hash);
    scrollToHash(hash);
  }
};

/**
 * Application navbar — supports app and landing variants.
 */
export default function Navbar({ variant = 'app' }) {
  const theme = useTheme();
  const { isDark } = useThemeMode();
  const location = useLocation();
  const { toggleSidebar } = useLayout();
  const { showToast } = useToast();
  const profile = useSelector((state) => state.user.profile);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pageTitle = getPageTitle(location.pathname).split(' | ')[0];

  const handleNotifications = () => {
    showToast('No new notifications', 'info');
  };

  if (variant === 'landing') {
    return (
      <>
        <MotionAppBar
          position="sticky"
          elevation={0}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          sx={{
            ...glassStyle(isDark),
            borderRadius: 0,
            borderBottom: `1px solid ${theme.palette.divider}`,
            bgcolor: 'transparent',
          }}
        >
          <Toolbar className="section-container" sx={{ minHeight: NAVBAR_HEIGHT, px: { xs: 2, md: 3 } }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              component={RouterLink}
              to={ROUTES.HOME}
              sx={{ textDecoration: 'none', flex: 1 }}
            >
              <FlightTakeoffIcon color="primary" />
              <GradientHeading variant="h6" component="span" sx={{ fontSize: { xs: '1rem', sm: '1.125rem' } }}>
                {APP_NAME}
              </GradientHeading>
            </Stack>

            <Stack direction="row" spacing={{ xs: 1, sm: 2 }} alignItems="center">
              <Button
                component={RouterLink}
                to={landingSectionLink('#destinations')}
                onClick={handleLandingSectionClick('#destinations')}
                color="inherit"
                sx={{ display: { xs: 'none', md: 'inline-flex' } }}
              >
                Destinations
              </Button>
              <Button
                component={RouterLink}
                to={landingSectionLink('#about')}
                onClick={handleLandingSectionClick('#about')}
                color="inherit"
                sx={{ display: { xs: 'none', md: 'inline-flex' } }}
              >
                About
              </Button>
              <GradientButton
                component={RouterLink}
                to={ROUTES.DASHBOARD}
                size="small"
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Get Started
              </GradientButton>
              <ThemeToggle size="small" />
              <IconButton
                onClick={() => setMobileMenuOpen(true)}
                sx={{ display: { xs: 'inline-flex', md: 'none' } }}
                aria-label="Open menu"
              >
                <MenuIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </MotionAppBar>

        <Drawer
          anchor="right"
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          PaperProps={{ sx: { width: 280 } }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2 }}>
            <GradientHeading variant="subtitle1">Menu</GradientHeading>
            <IconButton onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
              <CloseIcon />
            </IconButton>
          </Stack>
          <Divider />
          <List>
            {LANDING_LINKS.map((link) => (
              <ListItemButton
                key={link.hash}
                component={RouterLink}
                to={landingSectionLink(link.hash)}
                onClick={(event) => {
                  handleLandingSectionClick(link.hash)(event);
                  setMobileMenuOpen(false);
                }}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
          <Box sx={{ p: 2 }}>
            <GradientButton
              component={RouterLink}
              to={ROUTES.DASHBOARD}
              fullWidth
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </GradientButton>
          </Box>
        </Drawer>
      </>
    );
  }

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        bgcolor: 'background.paper',
      }}
    >
      <Toolbar sx={{ minHeight: NAVBAR_HEIGHT, gap: 2, px: { xs: 2, md: 3 } }}>
        <IconButton
          edge="start"
          onClick={toggleSidebar}
          sx={{ display: { xs: 'inline-flex', lg: 'none' } }}
          aria-label="Open menu"
        >
          <MenuIcon />
        </IconButton>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" fontWeight={700} noWrap color="text.primary">
            {pageTitle}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Plan smarter, travel better
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <IconButton size="small" aria-label="Notifications" onClick={handleNotifications}>
            <NotificationsNoneOutlinedIcon fontSize="small" />
          </IconButton>
          <ThemeToggle size="small" />
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            component={RouterLink}
            to={ROUTES.SETTINGS}
            sx={{
              textDecoration: 'none',
              pl: 1,
              borderLeft: 1,
              borderColor: 'divider',
              display: { xs: 'none', sm: 'flex' },
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: 'primary.main',
                fontSize: '0.875rem',
                fontWeight: 700,
              }}
            >
              {profile.name?.charAt(0) ?? 'T'}
            </Avatar>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Typography variant="subtitle2" lineHeight={1.2}>
                {profile.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {profile.email}
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
