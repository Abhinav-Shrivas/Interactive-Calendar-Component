import React, { useState } from 'react';
import monthThemes from '../../data/monthThemes';

export default function CalendarHeader({ currentMonth, currentYear, isTransitioning, transitionDirection }) {
  const theme = monthThemes[currentMonth];
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="calendar-header">
      {/* Hero Image */}
      <div className={`calendar-header__image-container ${
        isTransitioning ? `calendar-header__image-container--${transitionDirection}` : ''
      }`}>
        <img
          src={theme.image}
          alt={`${theme.name} landscape`}
          className={`calendar-header__image ${imageLoaded ? 'calendar-header__image--loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          draggable="false"
        />
        <div className="calendar-header__image-overlay" />

        {/* Diagonal accent shape */}
        <div className="calendar-header__accent-shape" style={{ '--accent-color': theme.accent }} />

        {/* Month/Year text overlay */}
        <div className="calendar-header__text">
          <span className="calendar-header__year">{currentYear}</span>
          <h1 className="calendar-header__month">{theme.name.toUpperCase()}</h1>
        </div>
      </div>
    </div>
  );
}
