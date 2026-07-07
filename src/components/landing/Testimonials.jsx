import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { GlassCard } from '@/components/ui';
import { mockTestimonials } from '@/mock';
import { APP_NAME } from '@/data/app';
import SectionHeading from './SectionHeading';
import { staggerContainer, slideUp } from '@/styles/animations';

const MotionGrid = motion.create(Grid);

/**
 * Customer testimonials section.
 */
export default function Testimonials({ testimonials = mockTestimonials }) {
  return (
    <Box component="section" id="about" sx={{ py: { xs: 6, md: 10 }, scrollMarginTop: `${80}px` }}>
      <Box className="section-container">
        <SectionHeading
          overline="Testimonials"
          title="Loved by Travelers"
          subtitle={`Join thousands of happy travelers who plan smarter with ${APP_NAME}.`}
        />

        <MotionGrid
          container
          spacing={3}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
        >
          {testimonials.map((item) => (
            <MotionGrid key={item.id} size={{ xs: 12, sm: 6, md: 3 }} variants={slideUp}>
              <GlassCard hover sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <FormatQuoteIcon color="primary" sx={{ fontSize: 32, mb: 1, opacity: 0.6 }} />
                <Typography variant="body2" color="text.secondary" sx={{ flex: 1, mb: 2, lineHeight: 1.7 }}>
                  &ldquo;{item.text}&rdquo;
                </Typography>
                <Rating value={item.rating} readOnly size="small" sx={{ mb: 2 }} />
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar src={item.avatar} alt={item.name} sx={{ width: 44, height: 44 }} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {item.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.role} · {item.destination}
                    </Typography>
                  </Box>
                </Stack>
              </GlassCard>
            </MotionGrid>
          ))}
        </MotionGrid>
      </Box>
    </Box>
  );
}
