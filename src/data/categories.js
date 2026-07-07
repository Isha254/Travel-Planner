/**
 * Shared category constants for expenses, filters, and sorting.
 */
export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food', color: '#F97316' },
  { id: 'hotel', label: 'Hotel', color: '#4F46E5' },
  { id: 'travel', label: 'Travel', color: '#06B6D4' },
  { id: 'shopping', label: 'Shopping', color: '#EC4899' },
  { id: 'others', label: 'Others', color: '#64748B' },
];

export const TRIP_STATUS = {
  UPCOMING: 'upcoming',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const SORT_OPTIONS = [
  { value: 'rating', label: 'Rating' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name' },
];
