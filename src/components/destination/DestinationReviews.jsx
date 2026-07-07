import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Rating from '@mui/material/Rating';
import Divider from '@mui/material/Divider';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import { GlassCard } from '@/components/ui';
import { formatDate } from '@/utils/date';

/**
 * Destination reviews section.
 */
export default function DestinationReviews({ reviews = [], averageRating = 0 }) {
  return (
    <GlassCard hover={false}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <RateReviewOutlinedIcon color="primary" />
        <Typography variant="h6" fontWeight={700}>
          Reviews
        </Typography>
        <Rating value={averageRating} precision={0.1} readOnly size="small" />
        <Typography variant="body2" color="text.secondary">
          ({reviews.length} reviews)
        </Typography>
      </Stack>

      <Stack spacing={2} divider={<Divider flexItem />}>
        {reviews.map((review) => (
          <Box key={review.id}>
            <Stack direction="row" spacing={1.5} alignItems="flex-start">
              <Avatar src={review.avatar} alt={review.author} sx={{ width: 40, height: 40 }} />
              <Box sx={{ flex: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle2" fontWeight={700}>
                    {review.author}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(review.date, 'MMM D, YYYY')}
                  </Typography>
                </Stack>
                <Rating value={review.rating} readOnly size="small" sx={{ my: 0.5 }} />
                <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                  {review.comment}
                </Typography>
              </Box>
            </Stack>
          </Box>
        ))}
      </Stack>

      {reviews.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No reviews yet. Be the first to share your experience!
        </Typography>
      )}
    </GlassCard>
  );
}
