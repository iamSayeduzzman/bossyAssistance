# Bossy Digital Assistant — Setup

## 1. Init project

```bash
npx create-expo-app BossyDigitalAssistant
cd BossyDigitalAssistant
```

## 2. Install dependencies

```bash
npx expo install expo-battery expo-brightness expo-sensors expo-network expo-notifications expo-blur expo-linear-gradient

npm install @react-native-async-storage/async-storage

# Volume reading requires a community native module —
# expo-av/expo-audio can only control the app's OWN sound volume,
# not read the phone's system/hardware volume.
npm install react-native-volume-manager
npx expo install expo-dev-client
```

`@expo/vector-icons` ships with every Expo template already — no install needed.

## 3. IMPORTANT — Expo Go limitation

`react-native-volume-manager` ships native code, so the Ear-Saver Mode
monitor will NOT work inside the plain **Expo Go** app. To test it for
real you need a development build:

```bash
npx expo run:android
# or
npx expo run:ios
```

Every other monitor (battery, brightness, sensors, network, AppState)
works fine in Expo Go.

## 4. Copy in the files

Replace/add the files below into the matching paths, then:

```bash
npx expo start
```

## Folder structure

```
BossyDigitalAssistant/
├── App.js
├── context/
│   ├── ThemeContext.js
│   ├── LanguageContext.js
│   └── AlertContext.js
├── hooks/
│   ├── useBossyMonitors.js
│   ├── useChargingMonitor.js
│   ├── useAngryBatteryMonitor.js
│   ├── useBrightnessMonitor.js
│   ├── useHydrationReminder.js
│   ├── useNightOwlMonitor.js
│   ├── usePostureMonitor.js
│   ├── usePedometerMonitor.js
│   ├── useVolumeMonitor.js
│   ├── useOverheatingMonitor.js
│   ├── useDoomscrollMonitor.js
│   ├── useNetworkMonitor.js
│   └── useLiveStatus.js
├── components/
│   ├── Header.js
│   ├── StatusDashboard.js
│   ├── GlassAlertOverlay.js
│   └── AboutSheet.js
└── utils/
    ├── messages.js
    ├── profile.js
    └── theme.js
```
