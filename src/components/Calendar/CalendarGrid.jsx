import React from 'react';
import DayCell from './DayCell';

const DAY_HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function CalendarGrid({
  grid,
  currentMonth,
  currentYear,
  isStart,
  isEnd,
  isInSelectedRange,
  isPreviewRange,
  onDateClick,
  onDateHover,
  onMouseLeave,
  isTransitioning,
  transitionDirection,
}) {
  return (
    <div className="calendar-grid-wrapper" onMouseLeave={onMouseLeave}>
      {/* Day Headers */}
      <div className="calendar-grid__headers">
        {DAY_HEADERS.map((day, i) => (
          <div
            key={day}
            className={`calendar-grid__header ${
              i >= 5 ? 'calendar-grid__header--weekend' : ''
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day Grid */}
      <div
        className={`calendar-grid ${
          isTransitioning ? `calendar-grid--${transitionDirection}` : ''
        }`}
      >
        {grid.map((date, index) => (
          <DayCell
            key={`${date.toISOString()}-${index}`}
            date={date}
            currentMonth={currentMonth}
            currentYear={currentYear}
            isStart={isStart(date)}
            isEnd={isEnd(date)}
            isInRange={isInSelectedRange(date)}
            isPreview={isPreviewRange(date)}
            onClick={onDateClick}
            onHover={onDateHover}
          />
        ))}
      </div>
    </div>
  );
}
