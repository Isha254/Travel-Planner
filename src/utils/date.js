import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

/**
 * Format a date string or Date object.
 */
export const formatDate = (date, format = 'MMM D, YYYY') => {
  if (!date) return '';
  return dayjs(date).format(format);
};

/**
 * Human-readable relative date (e.g. "in 3 days").
 */
export const formatRelative = (date) => {
  if (!date) return '';
  return dayjs(date).fromNow();
};

/**
 * Calculate days between two dates.
 */
export const daysBetween = (start, end) => {
  return dayjs(end).diff(dayjs(start), 'day');
};
