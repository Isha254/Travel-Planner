import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import {
  BudgetOverview,
  SetBudgetDialog,
  ExpenseForm,
  ExpenseFilters,
  ExpenseList,
} from '@/components/budget';
import { Chart } from '@/components/charts';
import { ConfirmationDialog } from '@/components/common';
import { GlassCard, GradientButton } from '@/components/ui';
import {
  selectTotalBudget,
  selectTotalSpent,
  selectRemainingBudget,
  selectExpensesByCategory,
  selectAllExpenses,
} from '@/redux/selectors';
import {
  setBudgetTotal,
  createExpense,
  updateExpenseById,
  deleteExpenseById,
} from '@/redux/thunks';
import { useToast } from '@/context/ToastContext';
import { searchItems } from '@/utils/search';

export default function BudgetPlannerPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const totalBudget = useSelector(selectTotalBudget);
  const totalSpent = useSelector(selectTotalSpent);
  const remainingBudget = useSelector(selectRemainingBudget);
  const expensesByCategory = useSelector(selectExpensesByCategory);
  const allExpenses = useSelector(selectAllExpenses);

  const [budgetDialogOpen, setBudgetDialogOpen] = useState(false);
  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('date-desc');

  const filteredExpenses = useMemo(() => {
    let result = [...allExpenses];

    if (category !== 'all') {
      result = result.filter((e) => e.category === category);
    }

    if (search.trim()) {
      result = searchItems(result, search, ['title', 'notes', 'category']);
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'date-desc':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return result;
  }, [allExpenses, category, search, sort]);

  const handleSaveBudget = async (total) => {
    setSaving(true);
    try {
      await dispatch(setBudgetTotal(total)).unwrap();
      showToast('Budget updated successfully');
      setBudgetDialogOpen(false);
    } catch {
      showToast('Failed to update budget', 'error');
    }
    setSaving(false);
  };

  const handleSaveExpense = async (data) => {
    setSaving(true);
    try {
      if (data.id) {
        await dispatch(updateExpenseById(data)).unwrap();
        showToast('Expense updated successfully');
      } else {
        await dispatch(createExpense(data)).unwrap();
        showToast('Expense added successfully');
      }
      setExpenseDialogOpen(false);
      setEditingExpense(null);
    } catch {
      showToast('Failed to save expense', 'error');
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await dispatch(deleteExpenseById(deleteId)).unwrap();
      showToast('Expense deleted successfully');
    } catch {
      showToast('Failed to delete expense', 'error');
    }
    setDeleteId(null);
  };

  const openAddExpense = () => {
    setEditingExpense(null);
    setExpenseDialogOpen(true);
  };

  const openEditExpense = (expense) => {
    setEditingExpense(expense);
    setExpenseDialogOpen(true);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" fontWeight={800} sx={{ fontFamily: 'var(--font-display)' }}>
          Budget Planner
        </Typography>
        <GradientButton startIcon={<AddIcon />} size="small" onClick={openAddExpense}>
          Add Expense
        </GradientButton>
      </Stack>

      <Box sx={{ mb: 3 }}>
        <BudgetOverview
          total={totalBudget}
          spent={totalSpent}
          remaining={remainingBudget}
          onEditBudget={() => setBudgetDialogOpen(true)}
        />
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <GlassCard hover={false} sx={{ height: '100%' }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Expense Breakdown
            </Typography>
            <Chart type="pie" data={expensesByCategory} height={280} />
          </GlassCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <GlassCard hover={false} sx={{ height: '100%' }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Spending by Category
            </Typography>
            <Chart type="bar" data={expensesByCategory} height={280} />
          </GlassCard>
        </Grid>
      </Grid>

      <GlassCard hover={false}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            All Expenses
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {filteredExpenses.length} of {allExpenses.length} expenses
          </Typography>
        </Stack>

        <ExpenseFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
        />

        <ExpenseList
          expenses={filteredExpenses}
          onEdit={openEditExpense}
          onDelete={setDeleteId}
          onAdd={openAddExpense}
        />
      </GlassCard>

      <SetBudgetDialog
        open={budgetDialogOpen}
        currentTotal={totalBudget}
        onClose={() => setBudgetDialogOpen(false)}
        onSave={handleSaveBudget}
        loading={saving}
      />

      <ExpenseForm
        open={expenseDialogOpen}
        onClose={() => {
          setExpenseDialogOpen(false);
          setEditingExpense(null);
        }}
        onSubmit={handleSaveExpense}
        initialData={editingExpense}
        loading={saving}
      />

      <ConfirmationDialog
        open={Boolean(deleteId)}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
}
