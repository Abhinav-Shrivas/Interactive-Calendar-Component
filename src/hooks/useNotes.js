import { useState, useCallback, useEffect, useRef } from 'react';

const STORAGE_PREFIX = 'wall-calendar-notes';

function getMonthKey(year, month) {
  return `${STORAGE_PREFIX}-${year}-${String(month + 1).padStart(2, '0')}`;
}

function getRangeKey(startDate, endDate) {
  if (!startDate || !endDate) return null;
  const s = startDate.toISOString().slice(0, 10);
  const e = endDate.toISOString().slice(0, 10);
  return `${STORAGE_PREFIX}-range-${s}-${e}`;
}

export default function useNotes(year, month, startDate, endDate) {
  const [monthlyNotes, setMonthlyNotes] = useState('');
  const [rangeNotes, setRangeNotes] = useState('');
  const [activeTab, setActiveTab] = useState('monthly'); // 'monthly' | 'range'
  const debounceRef = useRef(null);

  // Load monthly notes when month changes
  useEffect(() => {
    const key = getMonthKey(year, month);
    const saved = localStorage.getItem(key);
    setMonthlyNotes(saved || '');
  }, [year, month]);

  // Load range notes when range changes
  useEffect(() => {
    const key = getRangeKey(startDate, endDate);
    if (key) {
      const saved = localStorage.getItem(key);
      setRangeNotes(saved || '');
    } else {
      setRangeNotes('');
    }
  }, [startDate, endDate]);

  // Auto-save monthly notes (debounced)
  const updateMonthlyNotes = useCallback(
    (text) => {
      setMonthlyNotes(text);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        const key = getMonthKey(year, month);
        localStorage.setItem(key, text);
      }, 400);
    },
    [year, month]
  );

  // Auto-save range notes (debounced)
  const updateRangeNotes = useCallback(
    (text) => {
      setRangeNotes(text);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        const key = getRangeKey(startDate, endDate);
        if (key) {
          localStorage.setItem(key, text);
        }
      }, 400);
    },
    [startDate, endDate]
  );

  return {
    monthlyNotes,
    rangeNotes,
    activeTab,
    setActiveTab,
    updateMonthlyNotes,
    updateRangeNotes,
  };
}
