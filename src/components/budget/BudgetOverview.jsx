import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import { GlassCard } from '@/components/ui';
import { formatCurrency } from '@/utils/currency';
import { getBudgetPercentage } from '@/utils/budget';

/**
 * Budget overview with total, spent, remaining, and progress bar.
 */
export default function BudgetOverview({ total = 0, spent = 0, remaining = 0, onEditBudget }) {
  const percentage = getBudgetPercentage(spent, total);
  const isOverBudget = remaining < 0;

  const stats = [
    {
      label: 'Total Budget',
      value: formatCurrency(total),
      icon: AccountBalanceWalletOutlinedIcon,
      color: 'primary.main',
    },
    {
      label: 'Total Spent',
      value: formatCurrency(spent),
      icon: TrendingDownOutlinedIcon,
      color: 'warning.main',
    },
    {
      label: 'Remaining',
      value: formatCurrency(remaining),
      icon: SavingsOutlinedIcon,
      color: isOverBudget ? 'error.main' : 'success.main',
    },
  ];

  return (
    <GlassCard hover={false}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={700}>
          Budget Overview
        </Typography>
        {onEditBudget && (
          <IconButton onClick={onEditBudget} size="small" aria-label="Edit budget">
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
        )}
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Box
            key={label}
            sx={{
              flex: 1,
              p: 2,
              borderRadius: 2,
              bgcolor: 'action.hover',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'background.paper',
              }}
            >
              <Icon sx={{ color, fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                {label}
              </Typography>
              <Typography variant="h6" fontWeight={700} color={color}>
                {value}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>

      <Box>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
          <Typography variant="body2" color="text.secondary">
            Budget utilization
          </Typography>
          <Typography variant="body2" fontWeight={600} color={isOverBudget ? 'error.main' : 'text.primary'}>
            {percentage}% spent
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={Math.min(percentage, 100)}
          sx={{
            height: 10,
            borderRadius: 5,
            bgcolor: 'action.hover',
            '& .MuiLinearProgress-bar': {
              borderRadius: 5,
              background: isOverBudget
                ? 'linear-gradient(90deg, #F97316, #EF4444)'
                : percentage > 90
                  ? 'linear-gradient(90deg, #FBBF24, #F97316)'
                  : 'var(--gradient-primary)',
            },
          }}
        />
        {isOverBudget && (
          <Typography variant="caption" color="error.main" sx={{ mt: 0.5, display: 'block' }}>
            You are {formatCurrency(Math.abs(remaining))} over budget
          </Typography>
        )}
      </Box>
    </GlassCard>
  );
}
