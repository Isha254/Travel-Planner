import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { GlassCard } from '@/components/ui';
import { slideUp } from '@/styles/animations';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

/**
 * Personalized welcome banner for the dashboard.
 */
export default function WelcomeBanner({ name, tripCount = 0, countriesVisited = 0 }) {
  return (
    <motion.div initial="initial" animate="animate" variants={slideUp}>
      <GlassCard
        hover={false}
        sx={{
          background: 'var(--gradient-primary)',
          color: '#fff',
          border: 'none',
          position: 'relative',
          overflow: 'hidden',
          '& .MuiTypography-root': {
            color: 'inherit',
          },
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.1)',
          }}
        />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          sx={{ position: 'relative' }}
        >
          <Box>
            <Typography variant="body2" sx={{ opacity: 0.92, mb: 0.5 }}>
              {getGreeting()},
            </Typography>
            <Typography variant="h4" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
              {name} 👋
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
              You have {tripCount} trips planned. Ready for your next adventure?
            </Typography>
          </Box>
          <Stack direction="row" spacing={3} alignItems="center">
            <Box textAlign="center">
              <Typography variant="h5" fontWeight={800}>
                {tripCount}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.92 }}>
                Trips
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h5" fontWeight={800}>
                {countriesVisited}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.92 }}>
                Countries
              </Typography>
            </Box>
            <Avatar
              sx={{
                width: 56,
                height: 56,
                bgcolor: 'rgba(255,255,255,0.25)',
                fontSize: '1.25rem',
                fontWeight: 700,
                display: { xs: 'none', sm: 'flex' },
              }}
            >
              {name?.charAt(0) ?? 'T'}
            </Avatar>
          </Stack>
        </Stack>
      </GlassCard>
    </motion.div>
  );
}
