import React, { memo } from 'react';
import { isToday as checkIsToday, isSameMonth, format } from '../../utils/dateUtils';
import { getHoliday } from '../../data/holidays';

const DayCell = memo(function DayCell({
  date,
  currentMonth,
  currentYear,
  isStart,
  isEnd,
  isInRange,
  isPreview,
  onClick,
  onHover,
}) {
  const inCurrentMonth = isSameMonth(date, new Date(currentYear, currentMonth));
  const today = checkIsToday(date);
  const dayOfWeek = date.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const holiday = getHoliday(date);
  const dayNumber = date.getDate();

  const classNames = [
    'day-cell',
    !inCurrentMonth && 'day-cell--outside',
    today && 'day-cell--today',
    isWeekend && 'day-cell--weekend',
    isStart && 'day-cell--start',
    isEnd && 'day-cell--end',
    isInRange && 'day-cell--in-range',
    isPreview && !isStart && !isEnd && !isInRange && 'day-cell--preview',
    holiday && 'day-cell--holiday',
    isStart && isEnd && 'day-cell--single',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classNames}
      onClick={() => onClick(date)}
      onMouseEnter={() => onHover(date)}
      aria-label={`${format(date, 'MMMM d, yyyy')}${holiday ? ` — ${holiday}` : ''}`}
      title={holiday || undefined}
      tabIndex={inCurrentMonth ? 0 : -1}
      type="button"
      id={`day-${format(date, 'yyyy-MM-dd')}`}
    >
      <span className="day-cell__number">{dayNumber}</span>
      {today && <span className="day-cell__today-dot" />}
      {holiday && <span className="day-cell__holiday-dot" />}
    </button>
  );
});

export default DayCell;
