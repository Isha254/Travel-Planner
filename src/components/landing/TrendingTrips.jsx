import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { TripCard } from '@/components/cards';
import SectionHeading from './SectionHeading';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionGrid = motion.create(Grid);

/**
 * Trending / upcoming trips section.
 */
export default function TrendingTrips({ trips = [] }) {
  if (!trips.length) return null;

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        bgcolor: (t) => `${t.palette.primary.main}08`,
      }}
    >
      <Box className="section-container">
        <SectionHeading
          overline="Trending"
          title="Popular Trips"
          subtitle="See what fellow travelers are planning. Get inspired for your next getaway."
        />

        <MotionGrid
          container
          spacing={3}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
        >
          {trips.map((trip, index) => (
            <MotionGrid
              key={trip.id}
              size={{ xs: 12, sm: 6, md: 3 }}
              variants={slideUp}
              custom={index}
            >
              <TripCard trip={trip} />
            </MotionGrid>
          ))}
        </MotionGrid>
      </Box>
    </Box>
  );
}
