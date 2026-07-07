import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

/**
 * Image gallery hero for destination details.
 */
export default function DestinationGallery({ images = [], name = '' }) {
  const [active, setActive] = useState(0);
  const safeImages = images.length ? images : ['https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200'];

  const prev = () => setActive((i) => (i === 0 ? safeImages.length - 1 : i - 1));
  const next = () => setActive((i) => (i === safeImages.length - 1 ? 0 : i + 1));

  return (
    <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', mb: 3 }}>
      <Box sx={{ height: { xs: 280, md: 420 }, position: 'relative' }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={safeImages[active]}
            alt={`${name} - image ${active + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AnimatePresence>

        {safeImages.length > 1 && (
          <>
            <IconButton
              onClick={prev}
              sx={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(255,255,255,0.9)',
                '&:hover': { bgcolor: 'white' },
              }}
              aria-label="Previous image"
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              onClick={next}
              sx={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(255,255,255,0.9)',
                '&:hover': { bgcolor: 'white' },
              }}
              aria-label="Next image"
            >
              <ChevronRightIcon />
            </IconButton>
          </>
        )}
      </Box>

      {safeImages.length > 1 && (
        <Box sx={{ display: 'flex', gap: 1, p: 1.5, bgcolor: 'background.paper' }}>
          {safeImages.map((img, i) => (
            <Box
              key={i}
              component="button"
              onClick={() => setActive(i)}
              sx={{
                flex: 1,
                height: 64,
                borderRadius: 1.5,
                overflow: 'hidden',
                border: 2,
                borderColor: i === active ? 'primary.main' : 'transparent',
                cursor: 'pointer',
                p: 0,
                opacity: i === active ? 1 : 0.6,
                transition: 'all 0.2s',
              }}
            >
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
