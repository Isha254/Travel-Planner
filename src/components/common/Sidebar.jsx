import { useLocation, Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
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
import { NAV_ITEMS } from '@/data/navigation';
import { getNavIcon } from '@/utils/navIcons';
import { ROUTES } from '@/routes';
import { APP_NAME } from '@/data/app';
import { useLayout } from '@/context';
import { GradientHeading } from '@/components/ui';
import { SIDEBAR_WIDTH } from '@/layouts/constants';

const MotionListItem = motion.create(ListItemButton);

const isActivePath = (pathname, path) => {
  if (path === ROUTES.DASHBOARD) return pathname === path;
  return pathname === path || pathname.startsWith(`${path}/`);
};

function SidebarContent({ onNavigate }) {
  const location = useLocation();
  const { collapsed } = useLayout();
  const theme = useTheme();

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        borderRadius: 0,
        borderRight: `1px solid ${theme.palette.divider}`,
        boxShadow: 1,
      }}
    >
      {/* Logo */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        component={RouterLink}
        to={ROUTES.DASHBOARD}
        onClick={onNavigate}
        sx={{
          px: collapsed ? 1.5 : 2.5,
          py: 2,
          textDecoration: 'none',
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <FlightTakeoffIcon color="primary" />
        {!collapsed && (
          <GradientHeading variant="subtitle1" component="span" sx={{ fontSize: '1rem' }}>
            {APP_NAME}
          </GradientHeading>
        )}
      </Stack>

      <Divider />

      {/* Navigation */}
      <List sx={{ flex: 1, px: 1, py: 1.5 }}>
        {NAV_ITEMS.map((item, index) => {
          const Icon = getNavIcon(item.icon);
          const active = isActivePath(location.pathname, item.path);

          const button = (
            <MotionListItem
              key={item.path}
              component={RouterLink}
              to={item.path}
              onClick={onNavigate}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                justifyContent: collapsed ? 'center' : 'flex-start',
                px: collapsed ? 1.5 : 2,
                bgcolor: active ? 'action.selected' : 'transparent',
                '&.Mui-selected, &.active': {
                  bgcolor: 'action.selected',
                },
                ...(active && {
                  bgcolor: (t) => `${t.palette.primary.main}14`,
                  borderLeft: (t) => `3px solid ${t.palette.primary.main}`,
                }),
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: collapsed ? 0 : 40,
                  color: active ? 'primary.main' : 'text.secondary',
                  justifyContent: 'center',
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: active ? 600 : 500,
                    fontSize: '0.875rem',
                    color: active ? 'primary.main' : 'text.primary',
                  }}
                />
              )}
            </MotionListItem>
          );

          return collapsed ? (
            <Tooltip key={item.path} title={item.label} placement="right">
              {button}
            </Tooltip>
          ) : (
            button
          );
        })}
      </List>
    </Box>
  );
}

/**
 * Responsive sidebar — permanent on desktop, drawer on mobile.
 */
export default function Sidebar() {
  const { isMobile, mobileOpen, closeSidebar, collapsed, toggleCollapsed, sidebarWidth } =
    useLayout();

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={closeSidebar}
        ModalProps={{ keepMounted: true }}
        sx={{
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            border: 'none',
          },
        }}
      >
        <SidebarContent onNavigate={closeSidebar} />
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
        position: 'relative',
      }}
    >
      <SidebarContent />

      <IconButton
        onClick={toggleCollapsed}
        size="small"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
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
