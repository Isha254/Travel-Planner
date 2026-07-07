import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import {
  GlassCard,
  GradientButton,
  GradientHeading,
  ThemeToggle,
} from '@/components/ui';
import { colors } from '@/styles/tokens';
import { APP_NAME } from '@/data/app';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionBox = motion.create(Box);

const colorSwatches = [
  { name: 'Primary', color: colors.primary.main },
  { name: 'Secondary', color: colors.secondary.main },
  { name: 'Accent', color: colors.accent.main },
];

/**
 * Temporary theme preview page — validates Module 3 deliverables.
 * Replaced by Landing Page in Module 9.
 */
export default function ThemeShowcase() {
  return (
    <Box className="mesh-bg page-enter" sx={{ minHeight: '100vh', py: 6 }}>
      <Box className="section-container">
        <MotionBox
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Header */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 6 }}
            component={motion.div}
            variants={slideUp}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <FlightTakeoffIcon sx={{ color: 'primary.main', fontSize: 32 }} />
              <GradientHeading variant="h5" component="span">
                {APP_NAME}
              </GradientHeading>
              <Chip label="Theme Module" size="small" color="primary" variant="outlined" />
            </Stack>
            <ThemeToggle />
          </Stack>

          {/* Hero */}
          <GlassCard hover={false} sx={{ mb: 4, textAlign: 'center' }} component={motion.div} variants={slideUp}>
            <GradientHeading variant="h2" sx={{ mb: 1.5 }}>
              Premium Design System
            </GradientHeading>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 3 }}>
              Glassmorphism, gradient buttons, modern typography, and smooth dark mode —
              built for a production SaaS experience.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
              <GradientButton startIcon={<FlightTakeoffIcon />}>
                Plan a Trip
              </GradientButton>
              <GradientButton variant="accent">Explore Destinations</GradientButton>
              <Button variant="outlined" color="primary">
                Learn More
              </Button>
            </Stack>
          </GlassCard>

          {/* Component grid */}
          <Grid container spacing={3}>
            {/* Typography */}
            <Grid size={{ xs: 12, md: 6 }}>
              <GlassCard component={motion.div} variants={slideUp}>
                <Typography variant="overline" color="primary" gutterBottom>
                  Typography
                </Typography>
                <Typography variant="h4" gutterBottom>
                  Plus Jakarta Sans
                </Typography>
                <Typography variant="body1" gutterBottom>
                  Body text uses Inter for excellent readability across all screen sizes.
                </Typography>
                <Typography variant="body2">
                  Secondary text for descriptions, captions, and supporting content.
                </Typography>
              </GlassCard>
            </Grid>

            {/* Color palette */}
            <Grid size={{ xs: 12, md: 6 }}>
              <GlassCard component={motion.div} variants={slideUp}>
                <Typography variant="overline" color="primary" gutterBottom>
                  Color Palette
                </Typography>
                <Stack spacing={1.5}>
                  {colorSwatches.map(({ name, color }) => (
                    <Stack key={name} direction="row" alignItems="center" spacing={2}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2,
                          bgcolor: color,
                          boxShadow: 2,
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle2">{name}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {color}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </GlassCard>
            </Grid>

            {/* Glass cards */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <GlassCard>
                <Typography variant="h6" gutterBottom>
                  Glass Card
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Frosted glass effect with soft shadows and hover lift.
                </Typography>
              </GlassCard>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <GlassCard>
                <Typography variant="h6" gutterBottom>
                  Rounded UI
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Consistent border radius across all components.
                </Typography>
              </GlassCard>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <GlassCard>
                <Typography variant="h6" gutterBottom>
                  Dark Mode
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Toggle the theme using the button in the top-right corner.
                </Typography>
              </GlassCard>
            </Grid>
          </Grid>
        </MotionBox>
      </Box>
    </Box>
  );
}
