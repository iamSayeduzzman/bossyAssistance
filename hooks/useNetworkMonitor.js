/**
 * hooks/useNetworkMonitor.js
 * -----------------------------------------------------------------------
 * Feature 11 — Offline Sarcasm.
 * Fires once on the transition from online -> offline (not on every
 * network-state event), so reconnecting and dropping again triggers a
 * fresh comment rather than spamming while offline.
 * -----------------------------------------------------------------------
 */
import { useEffect, useRef } from 'react';
import * as Network from 'expo-network';

export default function useNetworkMonitor(onTrigger) {
  const wasOffline = useRef(false);

  useEffect(() => {
    let subscription;

    (async () => {
      const state = await Network.getNetworkStateAsync();
      wasOffline.current = !state.isConnected || state.isInternetReachable === false;

      subscription = Network.addNetworkStateListener((state) => {
        const isOffline = !state.isConnected || state.isInternetReachable === false;
        if (isOffline && !wasOffline.current) {
          onTrigger('offline');
        }
        wasOffline.current = isOffline;
      });
    })();

    return () => subscription?.remove();
  }, [onTrigger]);
}
