/**
 * hooks/useHydrationReminder.js
 * -----------------------------------------------------------------------
 * Feature 3 — Hydration Alert.
 * Simplest of all the monitors: just fires every hour on a plain
 * setInterval while the app is mounted. (For a reminder that should
 * also fire while the app is backgrounded, swap this for an
 * expo-notifications scheduled local notification instead.)
 * -----------------------------------------------------------------------
 */
import { useEffect } from 'react';

const ONE_HOUR = 60 * 60 * 1000;

export default function useHydrationReminder(onTrigger) {
  useEffect(() => {
    const intervalId = setInterval(() => onTrigger('hydration'), ONE_HOUR);
    return () => clearInterval(intervalId);
  }, [onTrigger]);
}
