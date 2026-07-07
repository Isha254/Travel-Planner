import { createAsyncThunk } from '@reduxjs/toolkit';
import localStorageService from '@/services/localStorageService';
import { generateId } from '@/utils/id';

export const fetchBudgetData = createAsyncThunk('budget/fetchAll', async () => {
  const budget = localStorageService.getBudget();
  const expenses = localStorageService.getExpenses();
  return {
    totalBudget: budget?.total ?? 0,
    expenses,
  };
});

export const setBudgetTotal = createAsyncThunk('budget/setTotal', async (total) => {
  localStorageService.setBudget({ total });
  return total;
});

export const createExpense = createAsyncThunk('budget/createExpense', async (expenseData, { getState }) => {
  const newExpense = {
    id: generateId('exp'),
    date: new Date().toISOString(),
    ...expenseData,
  };
  const expenses = [...getState().budget.expenses, newExpense];
  localStorageService.setExpenses(expenses);
  return newExpense;
});

export const updateExpenseById = createAsyncThunk(
  'budget/updateExpense',
  async (expenseData, { getState }) => {
    const expenses = getState().budget.expenses.map((e) =>
      e.id === expenseData.id ? { ...e, ...expenseData } : e,
    );
    localStorageService.setExpenses(expenses);
    return expenseData;
  },
);

export const deleteExpenseById = createAsyncThunk(
  'budget/deleteExpense',
  async (expenseId, { getState }) => {
    const expenses = getState().budget.expenses.filter((e) => e.id !== expenseId);
    localStorageService.setExpenses(expenses);
    return expenseId;
  },
);
