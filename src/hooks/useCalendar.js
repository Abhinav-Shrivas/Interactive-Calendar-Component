import { useState, useCallback, useMemo } from 'react';
import { getCalendarGrid, addMonths, subMonths } from '../utils/dateUtils';

export default function useCalendar() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState('next');

  const grid = useMemo(
    () => getCalendarGrid(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const goToNextMonth = useCallback(() => {
    setTransitionDirection('next');
    setIsTransitioning(true);
    setTimeout(() => {
      const next = addMonths(new Date(currentYear, currentMonth), 1);
      setCurrentMonth(next.getMonth());
      setCurrentYear(next.getFullYear());
      setIsTransitioning(false);
    }, 300);
  }, [currentMonth, currentYear]);

  const goToPrevMonth = useCallback(() => {
    setTransitionDirection('prev');
    setIsTransitioning(true);
    setTimeout(() => {
      const prev = subMonths(new Date(currentYear, currentMonth), 1);
      setCurrentMonth(prev.getMonth());
      setCurrentYear(prev.getFullYear());
      setIsTransitioning(false);
    }, 300);
  }, [currentMonth, currentYear]);

  const goToToday = useCallback(() => {
    const now = new Date();
    if (now.getMonth() === currentMonth && now.getFullYear() === currentYear) return;
    setTransitionDirection(
      new Date(currentYear, currentMonth) > now ? 'prev' : 'next'
    );
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentMonth(now.getMonth());
      setCurrentYear(now.getFullYear());
      setIsTransitioning(false);
    }, 300);
  }, [currentMonth, currentYear]);

  return {
    currentMonth,
    currentYear,
    grid,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    isTransitioning,
    transitionDirection,
  };
}
