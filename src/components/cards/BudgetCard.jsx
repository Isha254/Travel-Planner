import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import IconButton from '@mui/material/IconButton';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { GlassCard } from '@/components/ui';
import { ROUTES } from '@/routes';
import { formatCurrency } from '@/utils/currency';
import { getBudgetPercentage } from '@/utils/budget';

/**
 * Budget summary card with spend progress.
 */
export default function BudgetCard({ total = 0, spent = 0, remaining = 0, interactive = false }) {
  const percentage = getBudgetPercentage(spent, total);

  return (
    <GlassCard
      hover={interactive}
      sx={{
        height: '100%',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        ...(interactive && {
          '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
        }),
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          Budget Summary
        </Typography>
        <IconButton
          component={RouterLink}
          to={ROUTES.BUDGET}
          size="small"
          aria-label="View budget"
        >
          <ArrowForwardIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Stack spacing={2}>
        <Box>
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
            <Typography variant="body2" color="text.secondary">
              Total Budget
            </Typography>
            <Typography variant="subtitle2" fontWeight={700}>
              {formatCurrency(total)}
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={Math.min(percentage, 100)}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'action.hover',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                background: percentage > 90
                  ? 'linear-gradient(90deg, #F97316, #EF4444)'
                  : 'var(--gradient-primary)',
              },
            }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            {percentage}% spent
          </Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <Box sx={{ flex: 1, p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}>
            <Typography variant="caption" color="text.secondary">
              Spent
            </Typography>
            <Typography variant="subtitle1" fontWeight={700} color="warning.main">
              {formatCurrency(spent)}
            </Typography>
          </Box>
          <Box sx={{ flex: 1, p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}>
            <Typography variant="caption" color="text.secondary">
              Remaining
            </Typography>
            <Typography variant="subtitle1" fontWeight={700} color="success.main">
              {formatCurrency(remaining)}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </GlassCard>
  );
}
