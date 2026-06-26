/**
 * hooks/usePedometerMonitor.js
 * -----------------------------------------------------------------------
 * Feature 6 — Touch Grass (Pedometer).
 * Every 15 minutes, if it's past 5 PM, pulls today's step count
 * (midnight -> now) and fires the alert if it's under 500 steps.
 * 1-hour cooldown between nags.
 *
 * NOTE: expo-sensors' Pedometer has solid iOS support; Android support
 * depends on the device's hardware step-counter sensor and OS version —
 * test on a real device, not just a simulator.
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import { Pedometer } from 'expo-sensors';

const CHECK_INTERVAL = 15 * 60 * 1000;
const STEP_THRESHOLD = 500;
const TOUCH_GRASS_HOUR = 17; // 5 PM, 24-hour clock
const COOLDOWN = 60 * 60 * 1000;

export default function usePedometerMonitor(onTrigger) {
  const lastAlertAt = useRef(0);

  useEffect(() => {
    let intervalId;

    const checkSteps = async () => {
      const hour = new Date().getHours();
      if (hour < TOUCH_GRASS_HOUR) return;

      const cooledDown = Date.now() - lastAlertAt.current > COOLDOWN;
      if (!cooledDown) return;

      const isAvailable = await Pedometer.isAvailableAsync();
      if (!isAvailable) return;

      const end = new Date();
      const start = new Date();
      start.setHours(0, 0, 0, 0); // midnight — start of today

      try {
        const { steps } = await Pedometer.getStepCountAsync(start, end);
        if (steps < STEP_THRESHOLD) {
          onTrigger('pedometer');
          lastAlertAt.current = Date.now();
        }
      } catch (e) {
        // Pedometer not supported on this device/simulator — ignore.
      }
    };

    checkSteps();
    intervalId = setInterval(checkSteps, CHECK_INTERVAL);
    return () => clearInterval(intervalId);
  }, [onTrigger]);
}
