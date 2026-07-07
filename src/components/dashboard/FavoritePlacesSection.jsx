import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { GlassCard, CardImage } from '@/components/ui';
import { EmptyState } from '@/components/common';
import DashboardSectionHeader from './DashboardSectionHeader';
import { ROUTES, destinationPath } from '@/routes';
import { formatCurrency } from '@/utils/currency';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionBox = motion.create(Box);

/**
 * Favorite places horizontal strip for dashboard.
 */
export default function FavoritePlacesSection({ favorites = [] }) {
  const items = favorites.slice(0, 8);

  return (
    <Box>
      <DashboardSectionHeader
        title="Favorite Places"
        subtitle="Destinations you've saved for later"
        action={
          <Button
            component={RouterLink}
            to={ROUTES.FAVORITES}
            endIcon={<ArrowForwardIcon />}
            size="small"
            variant="outlined"
          >
            View All
          </Button>
        }
      />

      {items.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          description="Save destinations from the landing page or explore new places."
        />
      ) : (
        <MotionBox
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-40px' }}
          sx={{
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            pb: 1.5,
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            '&::-webkit-scrollbar': { height: 6 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 3,
              bgcolor: 'action.disabled',
            },
          }}
        >
          {items.map((place) => (
            <MotionBox
              key={place.id}
              variants={slideUp}
              sx={{ flex: '0 0 200px', scrollSnapAlign: 'start' }}
            >
              <GlassCard
                component={RouterLink}
                to={destinationPath(place.id)}
                hover
                padding={0}
                sx={{
                  textDecoration: 'none',
                  color: 'inherit',
                  overflow: 'hidden',
                  height: '100%',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <CardImage src={place.image} alt={place.name} height={110} />
                <Box sx={{ p: 1.5 }}>
                  <Typography variant="subtitle2" fontWeight={700} noWrap>
                    {place.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {place.country}
                  </Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1 }}>
                    <Rating value={place.rating} readOnly size="small" precision={0.1} />
                    <Typography variant="caption" color="primary" fontWeight={700}>
                      {formatCurrency(place.price)}
                    </Typography>
                  </Stack>
                </Box>
              </GlassCard>
            </MotionBox>
          ))}
        </MotionBox>
      )}
    </Box>
  );
}
