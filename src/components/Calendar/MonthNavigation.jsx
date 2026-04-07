import React from 'react';

export default function MonthNavigation({ onPrev, onNext, onToday }) {
  return (
    <div className="month-nav no-print">
      <button
        className="month-nav__btn month-nav__btn--prev"
        onClick={onPrev}
        aria-label="Previous month"
        id="btn-prev-month"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M13 4L7 10L13 16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <button
        className="month-nav__btn month-nav__btn--today"
        onClick={onToday}
        aria-label="Go to today"
        id="btn-go-today"
      >
        Today
      </button>

      <button
        className="month-nav__btn month-nav__btn--next"
        onClick={onNext}
        aria-label="Next month"
        id="btn-next-month"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M7 4L13 10L7 16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
