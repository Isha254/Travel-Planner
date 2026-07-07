import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { GlassCard, GradientButton } from '@/components/ui';
import { ROUTES } from '@/routes';
import { slideUp } from '@/styles/animations';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const orbs = [
  { size: 180, top: '-20%', right: '-5%', delay: 0 },
  { size: 120, bottom: '-30%', left: '10%', delay: 0.4 },
  { size: 80, top: '20%', left: '45%', delay: 0.8 },
];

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
          minHeight: { xs: 200, md: 220 },
          '& .MuiTypography-root': { color: 'inherit' },
        }}
      >
        {orbs.map((orb, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -12, 0],
              x: [0, index % 2 === 0 ? 8 : -8, 0],
            }}
            transition={{
              duration: 5 + index,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: orb.delay,
            }}
            style={{
              position: 'absolute',
              width: orb.size,
              height: orb.size,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              top: orb.top,
              right: orb.right,
              bottom: orb.bottom,
              left: orb.left,
              pointerEvents: 'none',
            }}
          />
        ))}

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={3}
          sx={{ position: 'relative', zIndex: 1 }}
        >
          <Box sx={{ maxWidth: 520 }}>
            <Chip
              label="Your travel command center"
              size="small"
              sx={{
                mb: 1.5,
                bgcolor: 'rgba(255,255,255,0.18)',
                color: '#fff',
                fontWeight: 600,
                backdropFilter: 'blur(8px)',
              }}
            />
            <Typography variant="body2" sx={{ opacity: 0.92, mb: 0.5 }}>
              {getGreeting()},
            </Typography>
            <Typography
              variant="h4"
              fontWeight={800}
              sx={{ fontFamily: 'var(--font-display)', mb: 1 }}
            >
              {name} 👋
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 2.5 }}>
              {tripCount > 0
                ? `You have ${tripCount} trips on the horizon across ${countriesVisited} countries.`
                : 'No trips planned yet — your next adventure is one click away.'}
            </Typography>
            <GradientButton
              component={RouterLink}
              to={ROUTES.PLANNER}
              size="small"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: 'rgba(255,255,255,0.95) !important',
                color: 'primary.main !important',
                '&:hover': {
                  bgcolor: '#fff !important',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Plan Next Trip
            </GradientButton>
          </Box>

          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            {[
              { value: tripCount, label: 'Trips' },
              { value: countriesVisited, label: 'Countries' },
            ].map((stat) => (
              <Box
                key={stat.label}
                sx={{
                  textAlign: 'center',
                  px: 2.5,
                  py: 1.5,
                  borderRadius: 3,
                  bgcolor: 'rgba(255,255,255,0.14)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  minWidth: 88,
                  transition: 'transform 0.2s ease, background-color 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    bgcolor: 'rgba(255,255,255,0.22)',
                  },
                }}
              >
                <Typography variant="h4" fontWeight={800} lineHeight={1}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.92, fontWeight: 600 }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: 'rgba(255,255,255,0.25)',
                fontSize: '1.5rem',
                fontWeight: 700,
                border: '2px solid rgba(255,255,255,0.35)',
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
