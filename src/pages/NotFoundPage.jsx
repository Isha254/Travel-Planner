import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { GradientButton, GradientHeading, GlassCard } from '@/components/ui';
import { ROUTES } from '@/routes';
import { scaleIn } from '@/styles/animations';

const MotionBox = motion.create(Box);

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box
      className="mesh-bg"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <MotionBox
        initial="initial"
        animate="animate"
        variants={scaleIn}
        sx={{ width: '100%', maxWidth: 520 }}
      >
        <GlassCard hover={false} sx={{ textAlign: 'center' }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              bgcolor: 'error.main',
              color: 'error.contrastText',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 3,
              opacity: 0.9,
            }}
          >
            <ErrorOutlineOutlinedIcon sx={{ fontSize: 40 }} />
          </Box>

          <GradientHeading variant="h2" sx={{ mb: 1 }}>
            404
          </GradientHeading>

          <Typography variant="h5" gutterBottom fontWeight={600}>
            Page Not Found
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
            <GradientButton startIcon={<HomeOutlinedIcon />} onClick={() => navigate(ROUTES.HOME)}>
              Go Home
            </GradientButton>
            <GradientButton
              variant="accent"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(-1)}
            >
              Go Back
            </GradientButton>
          </Stack>
        </GlassCard>
      </MotionBox>
    </Box>
  );
}
