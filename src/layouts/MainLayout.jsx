import Box from '@mui/material/Box';
import { Navbar, Sidebar } from '@/components/common';
import AnimatedOutlet from '@/routes/AnimatedOutlet';

/**
 * Main application layout — sidebar, navbar, and content area.
 */
export default function MainLayout() {
  return (
    <Box
      className="main-layout mesh-bg"
      sx={{
        display: 'flex',
        minHeight: '100vh',
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          minHeight: '100vh',
        }}
      >
        <Navbar variant="app" />

        <Box
          component="main"
          className="section-container"
          sx={{
            flex: 1,
            px: { xs: 2, sm: 3 },
            py: { xs: 2, sm: 3 },
            maxWidth: 1400,
            width: '100%',
          }}
        >
          <AnimatedOutlet />
        </Box>
      </Box>
    </Box>
  );
}
