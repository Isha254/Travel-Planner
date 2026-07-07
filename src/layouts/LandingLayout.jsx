import Box from '@mui/material/Box';
import { Navbar, Footer } from '@/components/common';
import AnimatedOutlet from '@/routes/AnimatedOutlet';

/**
 * Landing page layout — navbar, content, and footer.
 */
export default function LandingLayout() {
  return (
    <Box
      className="landing-layout mesh-bg"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar variant="landing" />

      <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <AnimatedOutlet />
      </Box>

      <Footer />
    </Box>
  );
}
