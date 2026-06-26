/**
 * hooks/useChargingMonitor.js
 * -----------------------------------------------------------------------
 * Feature 1 — Charging Alert.
 * Fires once on every FALSE -> TRUE transition into BatteryState.CHARGING
 * (not on every battery-state event, so we don't nag repeatedly while
 * already plugged in).
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import * as Battery from 'expo-battery';

export default function useChargingMonitor(onTrigger) {
  const wasCharging = useRef(false);

  useEffect(() => {
    let subscription;

    (async () => {
      const { batteryState } = await Battery.getBatteryStateAsync();
      wasCharging.current = batteryState === Battery.BatteryState.CHARGING;

      subscription = Battery.addBatteryStateListener(({ batteryState }) => {
        const isCharging = batteryState === Battery.BatteryState.CHARGING;
        if (isCharging && !wasCharging.current) {
          onTrigger('charging');
        }
        wasCharging.current = isCharging;
      });
    })();

    return () => subscription?.remove();
  }, [onTrigger]);
}
