import { useState, useCallback } from 'react';
import { isSameDay, isBefore } from '../utils/dateUtils';

/**
 * State machine for date range selection:
 * 1. No selection → click sets start date
 * 2. Start selected → click sets end date (auto-swap if before start)
 * 3. Range selected → click resets, sets new start
 */
export default function useDateRange() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [selectionPhase, setSelectionPhase] = useState('idle'); // idle | selecting | complete

  const handleDateClick = useCallback(
    (date) => {
      if (selectionPhase === 'idle' || selectionPhase === 'complete') {
        // Start new selection
        setStartDate(date);
        setEndDate(null);
        setSelectionPhase('selecting');
      } else if (selectionPhase === 'selecting') {
        // Complete selection
        if (isSameDay(date, startDate)) {
          // Clicked same date — select single day
          setEndDate(date);
        } else if (isBefore(date, startDate)) {
          // Clicked before start — swap
          setEndDate(startDate);
          setStartDate(date);
        } else {
          setEndDate(date);
        }
        setSelectionPhase('complete');
      }
    },
    [selectionPhase, startDate]
  );

  const handleDateHover = useCallback(
    (date) => {
      if (selectionPhase === 'selecting') {
        setHoverDate(date);
      }
    },
    [selectionPhase]
  );

  const handleMouseLeave = useCallback(() => {
    setHoverDate(null);
  }, []);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
    setSelectionPhase('idle');
  }, []);

  const isStart = useCallback(
    (date) => startDate && isSameDay(date, startDate),
    [startDate]
  );

  const isEnd = useCallback(
    (date) => endDate && isSameDay(date, endDate),
    [endDate]
  );

  const isInSelectedRange = useCallback(
    (date) => {
      if (!startDate) return false;

      const effectiveEnd = endDate || hoverDate;
      if (!effectiveEnd) return false;

      const s = Math.min(startDate.getTime(), effectiveEnd.getTime());
      const e = Math.max(startDate.getTime(), effectiveEnd.getTime());
      const d = date.getTime();

      return d > s && d < e;
    },
    [startDate, endDate, hoverDate]
  );

  const isPreviewRange = useCallback(
    (date) => {
      if (selectionPhase !== 'selecting' || !startDate || !hoverDate) return false;
      const s = Math.min(startDate.getTime(), hoverDate.getTime());
      const e = Math.max(startDate.getTime(), hoverDate.getTime());
      const d = date.getTime();
      return d >= s && d <= e;
    },
    [selectionPhase, startDate, hoverDate]
  );

  return {
    startDate,
    endDate,
    hoverDate,
    selectionPhase,
    handleDateClick,
    handleDateHover,
    handleMouseLeave,
    clearSelection,
    isStart,
    isEnd,
    isInSelectedRange,
    isPreviewRange,
  };
}
