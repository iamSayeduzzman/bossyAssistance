/**
 * hooks/useBrightnessMonitor.js
 * -----------------------------------------------------------------------
 * Feature 2 — Brightness Alert.
 * Polls screen brightness every 2 minutes (expo-brightness has no
 * change listener, only a getter) and fires once brightness has stayed
 * above 80% for ~10 minutes straight. Re-armed after a 30-minute cooldown.
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import * as Brightness from 'expo-brightness';

const CHECK_INTERVAL = 2 * 60 * 1000; // poll every 2 minutes
const SUSTAINED_CHECKS_NEEDED = 5; // 5 * 2min ≈ 10 minutes sustained
const COOLDOWN = 30 * 60 * 1000; // don't repeat more than once every 30 min
const HIGH_BRIGHTNESS = 0.8;

export default function useBrightnessMonitor(onTrigger) {
  const consecutiveHighChecks = useRef(0);
  const lastAlertAt = useRef(0);

  useEffect(() => {
    let intervalId;

    (async () => {
      // Reading brightness doesn't strictly require permission on most
      // devices, but we request it defensively for the OEMs that gate it.
      const { status } = await Brightness.requestPermissionsAsync();
      if (status !== 'granted') return;

      intervalId = setInterval(async () => {
        try {
          const value = await Brightness.getBrightnessAsync();

          consecutiveHighChecks.current =
            value > HIGH_BRIGHTNESS ? consecutiveHighChecks.current + 1 : 0;

          const longEnough = consecutiveHighChecks.current >= SUSTAINED_CHECKS_NEEDED;
          const cooledDown = Date.now() - lastAlertAt.current > COOLDOWN;

          if (longEnough && cooledDown) {
            onTrigger('brightness');
            lastAlertAt.current = Date.now();
            consecutiveHighChecks.current = 0;
          }
        } catch (e) {
          // Some devices/emulators don't support brightness reads — ignore.
        }
      }, CHECK_INTERVAL);
    })();

    return () => clearInterval(intervalId);
  }, [onTrigger]);
}
