/**
 * hooks/useAngryBatteryMonitor.js
 * -----------------------------------------------------------------------
 * Feature 7 — Angry Battery.
 * Fires once when battery level drops below 15%, then "re-arms" itself
 * only after the level climbs back above 30% (i.e. it's been charged),
 * so it doesn't repeat every few seconds while sitting at 12%.
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import * as Battery from 'expo-battery';

const LOW_THRESHOLD = 0.15;
const RESET_THRESHOLD = 0.3;

export default function useAngryBatteryMonitor(onTrigger) {
  const hasAlerted = useRef(false);

  useEffect(() => {
    let subscription;

    (async () => {
      const level = await Battery.getBatteryLevelAsync();
      hasAlerted.current = level < LOW_THRESHOLD;

      subscription = Battery.addBatteryLevelListener(({ batteryLevel }) => {
        if (batteryLevel < LOW_THRESHOLD && !hasAlerted.current) {
          onTrigger('angryBattery');
          hasAlerted.current = true;
        } else if (batteryLevel > RESET_THRESHOLD) {
          hasAlerted.current = false; // re-arm once charged back up
        }
      });
    })();

    return () => subscription?.remove();
  }, [onTrigger]);
}
