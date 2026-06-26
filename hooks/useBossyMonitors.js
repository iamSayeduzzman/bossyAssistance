import { useCallback } from 'react';
import { useAlert } from '../context/AlertContext';

import useChargingMonitor from './useChargingMonitor';
import useAngryBatteryMonitor from './useAngryBatteryMonitor';
import useBrightnessMonitor from './useBrightnessMonitor';
import useHydrationReminder from './useHydrationReminder';
import useNightOwlMonitor from './useNightOwlMonitor';
import usePostureMonitor from './usePostureMonitor';
import usePedometerMonitor from './usePedometerMonitor';
import useVolumeMonitor from './useVolumeMonitor';
import useOverheatingMonitor from './useOverheatingMonitor';
import useDoomscrollMonitor from './useDoomscrollMonitor';
import useNetworkMonitor from './useNetworkMonitor';

export default function useBossyMonitors() {
  const { showAlert } = useAlert();
  const trigger = useCallback((category) => showAlert(category), [showAlert]);

  useChargingMonitor(trigger); 
  useBrightnessMonitor(trigger); 
  useHydrationReminder(trigger); 
  useNightOwlMonitor(trigger); 
  usePostureMonitor(trigger); 
  usePedometerMonitor(trigger); 
  useAngryBatteryMonitor(trigger); 
  useVolumeMonitor(trigger); 
  useOverheatingMonitor(trigger); 
  useDoomscrollMonitor(trigger); 
  useNetworkMonitor(trigger); 
}