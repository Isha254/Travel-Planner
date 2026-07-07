/**
 * Search and filter utilities for destinations and favorites.
 */
export const searchItems = (items = [], query = '', fields = ['name']) => {
  if (!query.trim()) return items;
  const lower = query.toLowerCase();
  return items.filter((item) =>
    fields.some((field) => String(item[field] ?? '').toLowerCase().includes(lower)),
  );
};

export const sortByField = (items = [], field, order = 'asc') => {
  return [...items].sort((a, b) => {
    const aVal = a[field] ?? 0;
    const bVal = b[field] ?? 0;
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
};

export const filterByPrice = (items = [], min = 0, max = Infinity) =>
  items.filter((item) => (item.price ?? 0) >= min && (item.price ?? 0) <= max);

export const paginate = (items = [], page = 1, perPage = 12) => {
  const start = (page - 1) * perPage;
  return {
    data: items.slice(start, start + perPage),
    total: items.length,
    totalPages: Math.ceil(items.length / perPage),
    page,
    perPage,
  };
};
