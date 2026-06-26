/**
 * hooks/useOverheatingMonitor.js
 * -----------------------------------------------------------------------
 * Feature 9 — Chill Mode (Overheating).
 *
 * IMPORTANT CAVEAT: Neither `expo-battery` nor any other public Expo SDK
 * module exposes the phone's actual thermal/temperature sensor — that
 * data is locked down by both iOS and Android for regular (non-system)
 * apps. This hook approximates "the phone is probably running hot" with
 * a reasonable heuristic instead: sustained charging during a long,
 * continuous active session — the classic combo that makes a phone
 * warm up. If you need real sensor data, you'd swap this for a custom
 * native module (e.g. wrapping Android's
 * `PowerManager.getCurrentThermalStatus()`).
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import * as Battery from 'expo-battery';

const CHECK_INTERVAL = 5 * 60 * 1000; // every 5 minutes
const HOT_STREAK_NEEDED = 3; // 3 * 5min ≈ 15 minutes of charging + active use
const COOLDOWN = 30 * 60 * 1000;
const LONG_SESSION_MS = 15 * 60 * 1000;

export default function useOverheatingMonitor(onTrigger) {
  const hotStreak = useRef(0);
  const lastAlertAt = useRef(0);
  const sessionStart = useRef(Date.now());

  useEffect(() => {
    const intervalId = setInterval(async () => {
      const { batteryState } = await Battery.getBatteryStateAsync();
      const isCharging = batteryState === Battery.BatteryState.CHARGING;
      const longSession = Date.now() - sessionStart.current > LONG_SESSION_MS;

      hotStreak.current = isCharging && longSession ? hotStreak.current + 1 : 0;

      const cooledDown = Date.now() - lastAlertAt.current > COOLDOWN;
      if (hotStreak.current >= HOT_STREAK_NEEDED && cooledDown) {
        onTrigger('overheating');
        lastAlertAt.current = Date.now();
        hotStreak.current = 0;
      }
    }, CHECK_INTERVAL);

    return () => clearInterval(intervalId);
  }, [onTrigger]);
}
