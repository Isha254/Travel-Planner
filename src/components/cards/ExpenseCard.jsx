import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { GlassCard } from '@/components/ui';
import { EXPENSE_CATEGORIES } from '@/data/categories';
import { formatCurrency } from '@/utils/currency';
import { formatDate } from '@/utils/date';
import tripService from '@/services/tripService';

const getCategoryMeta = (categoryId) =>
  EXPENSE_CATEGORIES.find((c) => c.id === categoryId) ?? EXPENSE_CATEGORIES[4];

/**
 * Single expense row card with category, amount, and actions.
 */
export default function ExpenseCard({ expense, onEdit, onDelete }) {
  const category = getCategoryMeta(expense.category);
  const linkedTrip = expense.tripId ? tripService.getById(expense.tripId) : null;

  return (
    <GlassCard hover={false} sx={{ p: 2 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
      >
        <Stack direction="row" alignItems="center" spacing={2} sx={{ flex: 1, minWidth: 0, width: '100%' }}>
          <Box
            sx={{
              width: 4,
              alignSelf: 'stretch',
              borderRadius: 2,
              bgcolor: category.color,
              flexShrink: 0,
              display: { xs: 'none', sm: 'block' },
            }}
          />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" sx={{ mb: 0.5 }}>
              <Typography variant="subtitle2" fontWeight={700}>
                {expense.title}
              </Typography>
              <Chip
                label={category.label}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  bgcolor: `${category.color}22`,
                  color: category.color,
                  fontWeight: 600,
                }}
              />
            </Stack>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <Typography variant="caption" color="text.secondary">
                {formatDate(expense.date)}
              </Typography>
              {linkedTrip && (
                <Typography variant="caption" color="text.secondary">
                  Trip: {linkedTrip.title}
                </Typography>
              )}
              {expense.notes && (
                <Typography variant="caption" color="text.secondary" sx={{ maxWidth: { sm: 200 } }}>
                  {expense.notes}
                </Typography>
              )}
            </Stack>
          </Box>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={1}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          <Typography variant="subtitle1" fontWeight={700}>
            {formatCurrency(expense.amount)}
          </Typography>

          {(onEdit || onDelete) && (
            <Stack direction="row" spacing={0.5}>
              {onEdit && (
                <IconButton size="small" onClick={onEdit} aria-label="Edit expense">
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>
              )}
              {onDelete && (
                <IconButton size="small" onClick={onDelete} aria-label="Delete expense">
                  <DeleteOutlinedIcon fontSize="small" color="error" />
                </IconButton>
              )}
            </Stack>
          )}
        </Stack>
      </Stack>
    </GlassCard>
  );
}
