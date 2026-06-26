/**
 * hooks/useVolumeMonitor.js
 * -----------------------------------------------------------------------
 * Feature 8 — Ear-Saver Mode.
 *
 * IMPORTANT CAVEAT: `expo-av` (and its successor `expo-audio`) can only
 * control the volume of sounds *the app itself* plays — neither one
 * exposes a way to read the phone's system/hardware output volume.
 * To genuinely react to the volume buttons we use the community native
 * module `react-native-volume-manager` instead. Because it ships native
 * code, it will NOT run inside plain "Expo Go" — you need a development
 * build:
 *    npx expo install expo-dev-client
 *    npx expo run:android   (or run:ios)
 * See the setup notes in the README for the full explanation.
 * -----------------------------------------------------------------------
 */
/**
import { useEffect, useRef } from 'react';
import { VolumeManager } from 'react-native-volume-manager';

const HIGH_VOLUME = 0.8;
const COOLDOWN = 10 * 60 * 1000;

export default function useVolumeMonitor(onTrigger) {
  const lastAlertAt = useRef(0);

  useEffect(() => {
    const subscription = VolumeManager.addVolumeListener((result) => {
      const cooledDown = Date.now() - lastAlertAt.current > COOLDOWN;
      if (result.volume > HIGH_VOLUME && cooledDown) {
        onTrigger('volume');
        lastAlertAt.current = Date.now();
      }
    });

    return () => subscription.remove();
  }, [onTrigger]);
}
*/

/**this code is to turn of this feature */
import { useEffect } from 'react';

export const useVolumeMonitor = () => {
  useEffect(() => {
    // Volume monitor is disabled for Expo Go
    console.log("Volume feature disabled to prevent crash");
  }, []);
};

export default useVolumeMonitor;