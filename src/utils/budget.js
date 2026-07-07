/**
 * Budget calculation utilities.
 */
export const calculateTotal = (expenses = []) =>
  expenses.reduce((sum, e) => sum + (e.amount ?? 0), 0);

export const calculateRemaining = (budget, spentOrExpenses = []) => {
  const spent = Array.isArray(spentOrExpenses)
    ? calculateTotal(spentOrExpenses)
    : (spentOrExpenses ?? 0);
  return (budget ?? 0) - spent;
};

export const groupByCategory = (expenses = []) =>
  expenses.reduce((acc, expense) => {
    const cat = expense.category ?? 'others';
    acc[cat] = (acc[cat] ?? 0) + (expense.amount ?? 0);
    return acc;
  }, {});

export const getBudgetPercentage = (spent, total) => {
  if (!total) return 0;
  return Math.min(100, Math.round((spent / total) * 100));
};
