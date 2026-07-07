import { createSelector } from '@reduxjs/toolkit';
import { calculateTotal, calculateRemaining, groupByCategory } from '@/utils/budget';

const selectBudgetState = (state) => state.budget;

export const selectTotalBudget = createSelector(selectBudgetState, (budget) => budget.totalBudget);
export const selectAllExpenses = createSelector(selectBudgetState, (budget) => budget.expenses);
export const selectBudgetLoading = createSelector(selectBudgetState, (budget) => budget.loading);
export const selectBudgetError = createSelector(selectBudgetState, (budget) => budget.error);

export const selectTotalSpent = createSelector(selectAllExpenses, (expenses) =>
  calculateTotal(expenses),
);

export const selectRemainingBudget = createSelector(
  selectTotalBudget,
  selectTotalSpent,
  (total, spent) => calculateRemaining(total, spent),
);

export const selectExpensesByCategory = createSelector(selectAllExpenses, (expenses) =>
  groupByCategory(expenses),
);

export const selectExpenseById = (id) =>
  createSelector(selectAllExpenses, (expenses) => expenses.find((e) => e.id === id) ?? null);
