import React, { useState, useEffect } from 'react';
import Calendar from './components/Calendar/Calendar';
import ThemeSwitcher from './components/ThemeSwitcher/ThemeSwitcher';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('wall-calendar-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('wall-calendar-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app" id="app-root">
      <ThemeSwitcher theme={theme} onToggle={toggleTheme} />
      <Calendar />
      <footer className="app__footer no-print">
        <p>
          Use <kbd>←</kbd> <kbd>→</kbd> arrow keys to navigate months
        </p>
      </footer>
    </div>
  );
}
