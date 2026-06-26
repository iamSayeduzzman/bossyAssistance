/**
 * hooks/useDoomscrollMonitor.js
 * -----------------------------------------------------------------------
 * Feature 10 — Doomscrolling Stopper.
 * Tracks how long the app has stayed continuously in the foreground.
 * Every minute it checks whether that streak has crossed 40 minutes;
 * if so, it fires the alert and resets the clock so the next nag is
 * another 40 minutes away.
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

const FOREGROUND_LIMIT = 40 * 60 * 1000; // 40 minutes
const CHECK_INTERVAL = 60 * 1000; // check every minute

export default function useDoomscrollMonitor(onTrigger) {
  const foregroundSince = useRef(Date.now());

  useEffect(() => {
    const handleAppStateChange = (nextState) => {
      if (nextState === 'active') {
        foregroundSince.current = Date.now();
      }
    };

    const appStateSub = AppState.addEventListener('change', handleAppStateChange);

    const intervalId = setInterval(() => {
      if (AppState.currentState !== 'active') return;

      const elapsed = Date.now() - foregroundSince.current;
      if (elapsed >= FOREGROUND_LIMIT) {
        onTrigger('doomscrolling');
        foregroundSince.current = Date.now(); // restart the 40-minute clock
      }
    }, CHECK_INTERVAL);

    return () => {
      appStateSub.remove();
      clearInterval(intervalId);
    };
  }, [onTrigger]);
}
