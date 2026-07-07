import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { DestinationCard } from '@/components/cards';
import SectionHeading from './SectionHeading';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionGrid = motion.create(Grid);

/**
 * Popular destinations grid section.
 */
export default function PopularDestinations({ destinations = [], onFavorite }) {
  return (
    <Box component="section" id="destinations" sx={{ py: { xs: 6, md: 10 }, scrollMarginTop: `${80}px` }}>
      <Box className="section-container">
        <SectionHeading
          overline="Explore"
          title="Popular Destinations"
          subtitle="Hand-picked destinations loved by travelers worldwide. Find your next adventure."
        />

        <MotionGrid
          container
          spacing={3}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
        >
          {destinations.map((destination, index) => (
            <MotionGrid
              key={destination.id}
              size={{ xs: 12, sm: 6, md: 4 }}
              variants={slideUp}
              custom={index}
            >
              <DestinationCard destination={destination} onFavorite={onFavorite} />
            </MotionGrid>
          ))}
        </MotionGrid>

        {destinations.length === 0 && (
          <Typography textAlign="center" color="text.secondary">
            No destinations match your search.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
