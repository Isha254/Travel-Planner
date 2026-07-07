import Stack from '@mui/material/Stack';
import { ExpenseCard } from '@/components/cards';
import { EmptyState } from '@/components/common';
import { GradientButton } from '@/components/ui';

/**
 * Renders a list of expense cards with empty state.
 */
export default function ExpenseList({ expenses = [], onEdit, onDelete, onAdd }) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        title="No expenses found"
        description="Add your first expense or adjust your filters."
        action={
          onAdd ? (
            <GradientButton onClick={onAdd} size="small">
              Add Expense
            </GradientButton>
          ) : null
        }
      />
    );
  }

  return (
    <Stack spacing={1.5}>
      {expenses.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onEdit={() => onEdit(expense)}
          onDelete={() => onDelete(expense.id)}
        />
      ))}
    </Stack>
  );
}
