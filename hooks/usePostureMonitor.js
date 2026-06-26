/**
 * hooks/usePostureMonitor.js
 * -----------------------------------------------------------------------
 * Feature 5 — Posture Police.
 * Samples the accelerometer's z-axis twice a second. When the phone is
 * lying completely flat (|z| close to 1), that streak is counted; once
 * it's been flat for ~60 seconds straight, fire the alert (15 min cooldown).
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import { Accelerometer } from 'expo-sensors';

const UPDATE_INTERVAL = 500; // ms between readings
const FLAT_THRESHOLD = 0.95; // |z| above this = phone lying flat
const READINGS_FOR_ALERT = 120; // 120 * 500ms ≈ 60 seconds flat
const COOLDOWN = 15 * 60 * 1000;

export default function usePostureMonitor(onTrigger) {
  const flatStreak = useRef(0);
  const lastAlertAt = useRef(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(UPDATE_INTERVAL);

    const subscription = Accelerometer.addListener(({ z }) => {
      const isFlat = Math.abs(z) > FLAT_THRESHOLD;
      flatStreak.current = isFlat ? flatStreak.current + 1 : 0;

      const longEnough = flatStreak.current >= READINGS_FOR_ALERT;
      const cooledDown = Date.now() - lastAlertAt.current > COOLDOWN;

      if (longEnough && cooledDown) {
        onTrigger('posture');
        lastAlertAt.current = Date.now();
        flatStreak.current = 0;
      }
    });

    return () => subscription.remove();
  }, [onTrigger]);
}
