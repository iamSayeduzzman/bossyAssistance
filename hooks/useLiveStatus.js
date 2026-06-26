/**
 * hooks/useLiveStatus.js
 * -----------------------------------------------------------------------
 * Lightweight, read-only snapshot of a couple of sensors, used purely to
 * populate the StatusDashboard UI. Intentionally separate from the
 * alerting hooks so simply rendering the dashboard never fires a bossy
 * message — only the dedicated monitor hooks do that.
 * -----------------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import * as Battery from 'expo-battery';
import * as Network from 'expo-network';

export default function useLiveStatus() {
  const [batteryLevel, setBatteryLevel] = useState(null);
  const [isCharging, setIsCharging] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    let batterySub;
    let networkSub;

    (async () => {
      const level = await Battery.getBatteryLevelAsync();
      const { batteryState } = await Battery.getBatteryStateAsync();
      setBatteryLevel(level);
      setIsCharging(batteryState === Battery.BatteryState.CHARGING);

      const net = await Network.getNetworkStateAsync();
      setIsOnline(net.isConnected && net.isInternetReachable !== false);

      batterySub = Battery.addBatteryLevelListener(({ batteryLevel }) => setBatteryLevel(batteryLevel));
      networkSub = Network.addNetworkStateListener((state) =>
        setIsOnline(state.isConnected && state.isInternetReachable !== false)
      );
    })();

    return () => {
      batterySub?.remove();
      networkSub?.remove();
    };
  }, []);

  return { batteryLevel, isCharging, isOnline };
}
