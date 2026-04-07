import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  isBefore,
  isAfter,
  addMonths,
  subMonths,
  differenceInCalendarDays,
} from 'date-fns';

/**
 * Generate a 6-row × 7-column grid of dates for a given month.
 * Week starts on Monday.
 */
export function getCalendarGrid(year, month) {
  const monthStart = startOfMonth(new Date(year, month));
  const monthEnd = endOfMonth(monthStart);

  // Week starts on Monday (weekStartsOn: 1)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Ensure we always have 42 days (6 rows)
  while (days.length < 42) {
    const lastDay = days[days.length - 1];
    days.push(new Date(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate() + 1));
  }

  return days;
}

/**
 * Check if a date is within a range (inclusive).
 */
export function isInRange(date, startDate, endDate) {
  if (!startDate || !endDate) return false;
  const d = date.getTime();
  const s = startDate.getTime();
  const e = endDate.getTime();
  return d >= Math.min(s, e) && d <= Math.max(s, e);
}

/**
 * Get friendly range label like "Apr 8 – Apr 15 (7 days)"
 */
export function getRangeLabel(startDate, endDate) {
  if (!startDate) return '';
  if (!endDate) return format(startDate, 'MMM d, yyyy');

  const days = Math.abs(differenceInCalendarDays(endDate, startDate)) + 1;
  const startStr = format(startDate, 'MMM d');
  const endStr = format(endDate, 'MMM d');

  if (isSameDay(startDate, endDate)) {
    return `${format(startDate, 'MMM d, yyyy')} (1 day)`;
  }

  return `${startStr} – ${endStr} (${days} days)`;
}

export {
  format,
  isSameDay,
  isSameMonth,
  isToday,
  isBefore,
  isAfter,
  addMonths,
  subMonths,
  differenceInCalendarDays,
};
