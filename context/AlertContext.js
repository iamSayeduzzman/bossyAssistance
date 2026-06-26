/**
 * context/AlertContext.js
 * -----------------------------------------------------------------------
 * Central place every monitor hook calls into: showAlert('charging'),
 * showAlert('hydration'), etc. Messages are queued so two monitors
 * firing at once don't overlap — GlassAlertOverlay always renders just
 * `current`, and the next queued alert slides in once it's dismissed.
 * -----------------------------------------------------------------------
 */
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getRandomMessage } from '../utils/messages';
import { useLanguage } from './LanguageContext';

const AlertContext = createContext(undefined);

export function AlertProvider({ children }) {
  const { language } = useLanguage();
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);

  const showAlert = useCallback(
    (category) => {
      const message = getRandomMessage(category, language);
      if (!message) return;
      const entry = { id: `${Date.now()}-${Math.random()}`, category, message };
      setQueue((prev) => [...prev, entry]);
    },
    [language]
  );

  const dismissAlert = useCallback(() => setCurrent(null), []);

  // Pop the next queued alert onto `current` whenever the slot frees up.
  useEffect(() => {
    if (!current && queue.length > 0) {
      setCurrent(queue[0]);
      setQueue((prev) => prev.slice(1));
    }
  }, [queue, current]);

  return (
    <AlertContext.Provider value={{ showAlert, current, dismissAlert }}>
      {children}
    </AlertContext.Provider>
  );
}

export const useAlert = () => {
  const ctx = useContext(AlertContext);
  if (!ctx) throw new Error('useAlert must be used within an AlertProvider');
  return ctx;
};
