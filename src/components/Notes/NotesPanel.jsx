import React from 'react';
import { getRangeLabel } from '../../utils/dateUtils';

export default function NotesPanel({
  monthlyNotes,
  rangeNotes,
  activeTab,
  setActiveTab,
  onMonthlyNotesChange,
  onRangeNotesChange,
  startDate,
  endDate,
  monthName,
  year,
  selectionPhase,
  clearSelection,
}) {
  const hasRange = selectionPhase === 'complete' && startDate && endDate;
  const rangeLabel = getRangeLabel(startDate, endDate);

  return (
    <aside className="notes-panel" id="notes-panel">
      {/* Notes Header */}
      <div className="notes-panel__header">
        <h2 className="notes-panel__title">Notes</h2>
        {hasRange && (
          <div className="notes-panel__range-badge">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="2" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.2"/>
              <line x1="1" y1="5.5" x2="13" y2="5.5" stroke="currentColor" strokeWidth="1.2"/>
              <line x1="4.5" y1="1" x2="4.5" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              <line x1="9.5" y1="1" x2="9.5" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span>{rangeLabel}</span>
            <button
              className="notes-panel__clear-btn"
              onClick={clearSelection}
              aria-label="Clear date selection"
              title="Clear selection"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Tab Switcher */}
      <div className="notes-panel__tabs">
        <button
          className={`notes-panel__tab ${activeTab === 'monthly' ? 'notes-panel__tab--active' : ''}`}
          onClick={() => setActiveTab('monthly')}
          id="tab-monthly-notes"
        >
          {monthName} {year}
        </button>
        <button
          className={`notes-panel__tab ${activeTab === 'range' ? 'notes-panel__tab--active' : ''}`}
          onClick={() => setActiveTab('range')}
          disabled={!hasRange}
          id="tab-range-notes"
        >
          Selection
        </button>
      </div>

      {/* Notes Content */}
      <div className="notes-panel__content">
        {activeTab === 'monthly' ? (
          <div className="notes-panel__textarea-wrapper">
            <textarea
              className="notes-panel__textarea"
              value={monthlyNotes}
              onChange={(e) => onMonthlyNotesChange(e.target.value)}
              placeholder={`Write your notes for ${monthName}...`}
              aria-label={`Notes for ${monthName} ${year}`}
              id="textarea-monthly-notes"
            />
            <div className="notes-panel__lines" aria-hidden="true">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="notes-panel__line" />
              ))}
            </div>
          </div>
        ) : (
          <div className="notes-panel__textarea-wrapper">
            {hasRange ? (
              <textarea
                className="notes-panel__textarea"
                value={rangeNotes}
                onChange={(e) => onRangeNotesChange(e.target.value)}
                placeholder={`Notes for ${rangeLabel}...`}
                aria-label={`Notes for ${rangeLabel}`}
                id="textarea-range-notes"
              />
            ) : (
              <div className="notes-panel__empty">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" opacity="0.3">
                  <rect x="6" y="8" width="28" height="26" rx="3" stroke="currentColor" strokeWidth="1.5"/>
                  <line x1="6" y1="15" x2="34" y2="15" stroke="currentColor" strokeWidth="1.5"/>
                  <line x1="13" y1="5" x2="13" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="27" y1="5" x2="27" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <p>Select a date range to add notes</p>
              </div>
            )}
            {hasRange && (
              <div className="notes-panel__lines" aria-hidden="true">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="notes-panel__line" />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="notes-panel__footer">
        <span className="notes-panel__autosave">Auto-saved to browser</span>
      </div>
    </aside>
  );
}
