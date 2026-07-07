import { createSlice } from '@reduxjs/toolkit';
import { hydrateStore, resetAppData } from '@/redux/thunks/hydrateThunk';
import {
  fetchBudgetData,
  setBudgetTotal,
  createExpense,
  updateExpenseById,
  deleteExpenseById,
} from '@/redux/thunks/budgetThunks';

const initialState = {
  totalBudget: 0,
  expenses: [],
  loading: false,
  error: null,
  hydrated: false,
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    setExpenses: (state, action) => {
      state.expenses = action.payload;
    },
    clearBudgetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateStore.fulfilled, (state, action) => {
        const { budget, expenses } = action.payload;
        if (budget) state.totalBudget = budget.total ?? 0;
        if (Array.isArray(expenses)) state.expenses = expenses;
        state.hydrated = true;
      })
      .addCase(resetAppData.fulfilled, (state, action) => {
        const { budget, expenses } = action.payload;
        if (budget) state.totalBudget = budget.total ?? 0;
        if (Array.isArray(expenses)) state.expenses = expenses;
      })
      .addCase(fetchBudgetData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBudgetData.fulfilled, (state, action) => {
        state.loading = false;
        state.totalBudget = action.payload.totalBudget;
        state.expenses = action.payload.expenses;
      })
      .addCase(fetchBudgetData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to fetch budget';
      })
      .addCase(setBudgetTotal.fulfilled, (state, action) => {
        state.totalBudget = action.payload;
      })
      .addCase(createExpense.fulfilled, (state, action) => {
        state.expenses.push(action.payload);
      })
      .addCase(updateExpenseById.fulfilled, (state, action) => {
        const index = state.expenses.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) {
          state.expenses[index] = { ...state.expenses[index], ...action.payload };
        }
      })
      .addCase(deleteExpenseById.fulfilled, (state, action) => {
        state.expenses = state.expenses.filter((e) => e.id !== action.payload);
      });
  },
});

export const { setExpenses, clearBudgetError } = budgetSlice.actions;
export default budgetSlice.reducer;
