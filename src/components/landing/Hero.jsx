import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import SearchIcon from '@mui/icons-material/Search';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import ExploreIcon from '@mui/icons-material/Explore';
import SavingsIcon from '@mui/icons-material/Savings';
import { GradientHeading, GradientButton } from '@/components/ui';
import { ROUTES, destinationPath } from '@/routes';
import { slideUp, staggerContainer } from '@/styles/animations';

const MotionBox = motion.create(Box);

const stats = [
  { icon: ExploreIcon, label: '200+ Destinations' },
  { icon: FlightTakeoffIcon, label: '50K+ Trips Planned' },
  { icon: SavingsIcon, label: '$2M+ Saved' },
];

/**
 * Landing page hero with search and quick stats.
 */
export default function Hero({ searchQuery, onSearchChange, onSearch, destinations = [] }) {
  const navigate = useNavigate();

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchQuery);
      return;
    }
    const match = destinations.find((d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    if (match) navigate(destinationPath(match.id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 6, md: 10 },
        pb: { xs: 8, md: 12 },
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -50,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <MotionBox
        className="section-container"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        sx={{ position: 'relative', textAlign: 'center' }}
      >
        <MotionBox variants={slideUp}>
          <Chip
            label="✈ Your Premium Travel Companion"
            color="primary"
            variant="outlined"
            sx={{ mb: 3, fontWeight: 600 }}
          />
        </MotionBox>

        <MotionBox variants={slideUp}>
          <GradientHeading
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
              lineHeight: 1.1,
              mb: 2,
              maxWidth: 800,
              mx: 'auto',
            }}
          >
            Plan Your Dream Journey With Confidence
          </GradientHeading>
        </MotionBox>

        <MotionBox variants={slideUp}>
          <Typography
            variant="h6"
            color="text.secondary"
            fontWeight={400}
            sx={{ maxWidth: 600, mx: 'auto', mb: 4, fontSize: { xs: '1rem', md: '1.2rem' } }}
          >
            Discover destinations, plan trips, track budgets, and manage weather — all in one
            beautiful travel platform.
          </Typography>
        </MotionBox>

        {/* Search bar */}
        <MotionBox variants={slideUp} sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
          <Paper
            elevation={0}
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: 2,
              py: 0.5,
              borderRadius: 3,
              border: 1,
              borderColor: 'divider',
              boxShadow: 'var(--shadow-elevated)',
              bgcolor: 'background.paper',
            }}
          >
            <SearchIcon color="action" sx={{ mr: 1 }} />
            <InputBase
              fullWidth
              placeholder="Search destinations — try 'Tokyo' or 'Bali'..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
              sx={{ py: 1.25, fontSize: '1rem' }}
              inputProps={{ 'aria-label': 'Search destinations' }}
            />
            <GradientButton size="small" onClick={handleSearch} sx={{ ml: 1, px: 2.5 }}>
              Search
            </GradientButton>
          </Paper>
        </MotionBox>

        <MotionBox variants={slideUp}>
          <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap sx={{ mb: 5 }}>
            <GradientButton onClick={() => navigate(ROUTES.PLANNER)}>
              Start Planning
            </GradientButton>
            <GradientButton variant="accent" onClick={() => navigate(ROUTES.DASHBOARD)}>
              View Dashboard
            </GradientButton>
          </Stack>
        </MotionBox>

        {/* Stats */}
        <MotionBox variants={slideUp}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={3}
            justifyContent="center"
            alignItems="center"
          >
            {stats.map(({ icon: Icon, label }) => (
              <Stack key={label} direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    opacity: 0.9,
                  }}
                >
                  <Icon fontSize="small" />
                </Box>
                <Typography variant="subtitle2" fontWeight={600}>
                  {label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </MotionBox>
      </MotionBox>
    </Box>
  );
}
