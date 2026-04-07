import React, { useEffect } from 'react';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import MonthNavigation from './MonthNavigation';
import NotesPanel from '../Notes/NotesPanel';
import useCalendar from '../../hooks/useCalendar';
import useDateRange from '../../hooks/useDateRange';
import useNotes from '../../hooks/useNotes';
import monthThemes from '../../data/monthThemes';
import './Calendar.css';
import '../Notes/Notes.css';

export default function Calendar() {
  const {
    currentMonth,
    currentYear,
    grid,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    isTransitioning,
    transitionDirection,
  } = useCalendar();

  const {
    startDate,
    endDate,
    selectionPhase,
    handleDateClick,
    handleDateHover,
    handleMouseLeave,
    clearSelection,
    isStart,
    isEnd,
    isInSelectedRange,
    isPreviewRange,
  } = useDateRange();

  const {
    monthlyNotes,
    rangeNotes,
    activeTab,
    setActiveTab,
    updateMonthlyNotes,
    updateRangeNotes,
  } = useNotes(currentYear, currentMonth, startDate, endDate);

  const theme = monthThemes[currentMonth];

  // Update CSS accent color when month changes
  useEffect(() => {
    document.documentElement.style.setProperty('--color-accent', theme.accent);
    document.documentElement.style.setProperty(
      '--color-accent-light',
      `${theme.accent}1f`
    );
    document.documentElement.style.setProperty(
      '--color-range-start',
      theme.accent
    );
    document.documentElement.style.setProperty(
      '--color-range-end',
      theme.accent
    );
    document.documentElement.style.setProperty(
      '--color-range-mid',
      `${theme.accent}1f`
    );
    document.documentElement.style.setProperty(
      '--color-today-ring',
      theme.accent
    );
  }, [theme.accent]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevMonth();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNextMonth();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextMonth, goToPrevMonth]);

  // Auto-switch to range notes tab when selection completes
  useEffect(() => {
    if (selectionPhase === 'complete') {
      setActiveTab('range');
    }
  }, [selectionPhase, setActiveTab]);

  return (
    <div className="calendar-container" id="calendar-container">
      {/* Spiral Binding */}
      <div className="calendar-spiral" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="calendar-spiral__ring" />
        ))}
      </div>

      <div className="calendar-body">
        {/* Left: Notes Panel */}
        <NotesPanel
          monthlyNotes={monthlyNotes}
          rangeNotes={rangeNotes}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onMonthlyNotesChange={updateMonthlyNotes}
          onRangeNotesChange={updateRangeNotes}
          startDate={startDate}
          endDate={endDate}
          monthName={theme.name}
          year={currentYear}
          selectionPhase={selectionPhase}
          clearSelection={clearSelection}
        />

        {/* Right: Hero Image + Grid */}
        <div className="calendar-main">
          <CalendarHeader
            currentMonth={currentMonth}
            currentYear={currentYear}
            isTransitioning={isTransitioning}
            transitionDirection={transitionDirection}
          />

          <div className="calendar-bottom">
            <MonthNavigation
              onPrev={goToPrevMonth}
              onNext={goToNextMonth}
              onToday={goToToday}
            />

            <CalendarGrid
              grid={grid}
              currentMonth={currentMonth}
              currentYear={currentYear}
              isStart={isStart}
              isEnd={isEnd}
              isInSelectedRange={isInSelectedRange}
              isPreviewRange={isPreviewRange}
              onDateClick={handleDateClick}
              onDateHover={handleDateHover}
              onMouseLeave={handleMouseLeave}
              isTransitioning={isTransitioning}
              transitionDirection={transitionDirection}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
