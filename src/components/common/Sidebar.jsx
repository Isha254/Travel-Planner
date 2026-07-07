import { useEffect } from 'react';
import { useLocation, Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import { NAV_ITEMS } from '@/data/navigation';
import { getNavIcon } from '@/utils/navIcons';
import { ROUTES } from '@/routes';
import { APP_NAME } from '@/data/app';
import { useLayout } from '@/context';
import { GradientHeading } from '@/components/ui';
import {
  SIDEBAR_WIDTH,
  MOBILE_DRAWER_WIDTH,
} from '@/layouts/constants';

const isActivePath = (pathname, path) => {
  if (path === ROUTES.DASHBOARD) return pathname === path;
  return pathname === path || pathname.startsWith(`${path}/`);
};

function SidebarContent({ onNavigate, isMobile = false, isCollapsed = false }) {
  const location = useLocation();
  const theme = useTheme();
  const showLabels = !isCollapsed;

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        borderRadius: 0,
        borderRight: isMobile ? 'none' : `1px solid ${theme.palette.divider}`,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          px: showLabels ? 2.5 : 1.5,
          py: 2,
          minHeight: 64,
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          component={RouterLink}
          to={ROUTES.DASHBOARD}
          onClick={onNavigate}
          sx={{
            textDecoration: 'none',
            justifyContent: showLabels ? 'flex-start' : 'center',
            flex: 1,
            minWidth: 0,
          }}
        >
          <FlightTakeoffIcon color="primary" sx={{ flexShrink: 0 }} />
          {showLabels && (
            <GradientHeading variant="subtitle1" component="span" sx={{ fontSize: '1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {APP_NAME}
            </GradientHeading>
          )}
        </Stack>

        {isMobile && (
          <IconButton onClick={onNavigate} aria-label="Close menu" edge="end" size="small">
            <CloseIcon />
          </IconButton>
        )}
      </Stack>

      <Divider />

      <List
        sx={{
          flex: 1,
          px: 1,
          py: 1.5,
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
      >
        {NAV_ITEMS.map((item, index) => {
          const Icon = getNavIcon(item.icon);
          const active = isActivePath(location.pathname, item.path);

          const button = (
            <ListItemButton
              component={RouterLink}
              to={item.path}
              onClick={onNavigate}
              selected={active}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                minHeight: isMobile ? 48 : 44,
                justifyContent: showLabels ? 'flex-start' : 'center',
                px: showLabels ? 2 : 1.5,
                py: isMobile ? 1.25 : 1,
                bgcolor: active ? 'action.selected' : 'transparent',
                transition: 'background-color 0.2s ease, transform 0.15s ease',
                ...(active && {
                  bgcolor: (t) => `${t.palette.primary.main}14`,
                  borderLeft: (t) => `3px solid ${t.palette.primary.main}`,
                }),
                '&:hover': {
                  bgcolor: active ? undefined : 'action.hover',
                },
                '&:active': isMobile ? { transform: 'scale(0.98)' } : {},
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: showLabels ? 40 : 0,
                  color: active ? 'primary.main' : 'text.secondary',
                  justifyContent: 'center',
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>
              {showLabels && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: active ? 600 : 500,
                    fontSize: isMobile ? '0.9375rem' : '0.875rem',
                    color: active ? 'primary.main' : 'text.primary',
                    noWrap: true,
                  }}
                />
              )}
            </ListItemButton>
          );

          const animatedButton = (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              {button}
            </motion.div>
          );

          if (isCollapsed && !isMobile) {
            return (
              <Tooltip key={item.path} title={item.label} placement="right" arrow>
                <Box component="span" sx={{ display: 'block' }}>
                  {animatedButton}
                </Box>
              </Tooltip>
            );
          }

          return animatedButton;
        })}
      </List>
    </Box>
  );
}

/**
 * Responsive sidebar — permanent on desktop, drawer on mobile/tablet.
 */
export default function Sidebar() {
  const location = useLocation();
  const { isMobile, mobileOpen, closeSidebar, collapsed, toggleCollapsed, sidebarWidth } =
    useLayout();

  useEffect(() => {
    if (isMobile) {
      closeSidebar();
    }
  }, [location.pathname, isMobile, closeSidebar]);

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={closeSidebar}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': {
            width: MOBILE_DRAWER_WIDTH,
            maxWidth: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            border: 'none',
          },
        }}
      >
        <SidebarContent onNavigate={closeSidebar} isMobile />
      </Drawer>
    );
  }

  return (
    <Box
      component="aside"
      sx={{
        width: sidebarWidth,
        flexShrink: 0,
        transition: 'width 0.25s ease',
        position: 'sticky',
        top: 0,
        alignSelf: 'flex-start',
        height: '100vh',
        display: { xs: 'none', lg: 'block' },
        zIndex: (t) => t.zIndex.drawer,
      }}
    >
      <Box
        sx={{
          height: '100%',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: 1,
        }}
      >
        <SidebarContent isCollapsed={collapsed} />
      </Box>

      <IconButton
        onClick={toggleCollapsed}
        size="small"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
        sx={{
          position: 'absolute',
          top: 20,
          right: -14,
          bgcolor: 'background.paper',
          border: 2,
          borderColor: 'primary.main',
          color: 'primary.main',
          boxShadow: 2,
          zIndex: 10,
          width: 28,
          height: 28,
          '&:hover': {
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
          },
        }}
      >
        {collapsed ? <ChevronRightIcon fontSize="small" /> : <ChevronLeftIcon fontSize="small" />}
      </IconButton>
    </Box>
  );
}
