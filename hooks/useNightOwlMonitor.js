/**
 * hooks/useNightOwlMonitor.js
 * -----------------------------------------------------------------------
 * Feature 4 — Night Owl Alert.
 * Checks the local clock every 5 minutes; fires whenever the time falls
 * between 2 AM and 5 AM, with a 30-minute cooldown so it nags
 * periodically through the night rather than just once.
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';

const CHECK_INTERVAL = 5 * 60 * 1000;
const COOLDOWN = 30 * 60 * 1000;
const NIGHT_OWL_START_HOUR = 2;
const NIGHT_OWL_END_HOUR = 5;

export default function useNightOwlMonitor(onTrigger) {
  const lastAlertAt = useRef(0);

  useEffect(() => {
    const check = () => {
      const hour = new Date().getHours();
      const isNightOwlHour = hour >= NIGHT_OWL_START_HOUR && hour < NIGHT_OWL_END_HOUR;
      const cooledDown = Date.now() - lastAlertAt.current > COOLDOWN;

      if (isNightOwlHour && cooledDown) {
        onTrigger('nightOwl');
        lastAlertAt.current = Date.now();
      }
    };

    check(); // catch the case where the app is opened already inside the window
    const intervalId = setInterval(check, CHECK_INTERVAL);
    return () => clearInterval(intervalId);
  }, [onTrigger]);
}
