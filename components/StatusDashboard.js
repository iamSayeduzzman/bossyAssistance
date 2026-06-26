/**
 * components/StatusDashboard.js
 * -----------------------------------------------------------------------
 * Main "control panel" UI: live battery + network stat cards up top,
 * then a grid of all 11 monitors with a pulsing "live" dot so the app
 * doesn't feel like a blank screen waiting for an alert to happen.
 * -----------------------------------------------------------------------
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import useLiveStatus from '../hooks/useLiveStatus';

const MONITORS = [
  { key: 'charging', icon: 'flash', label: 'Charging Watch' },
  { key: 'brightness', icon: 'sunny', label: 'Brightness Guard' },
  { key: 'hydration', icon: 'water', label: 'Hydration Timer' },
  { key: 'nightOwl', icon: 'moon', label: 'Night Owl Watch' },
  { key: 'posture', icon: 'body', label: 'Posture Police' },
  { key: 'pedometer', icon: 'walk', label: 'Touch Grass' },
  { key: 'angryBattery', icon: 'battery-dead', label: 'Angry Battery' },
  { key: 'volume', icon: 'volume-high', label: 'Ear Saver' },
  { key: 'overheating', icon: 'thermometer', label: 'Chill Mode' },
  { key: 'doomscrolling', icon: 'phone-portrait', label: 'Doomscroll Stop' },
  { key: 'offline', icon: 'cloud-offline', label: 'Offline Sarcasm' }
];

export default function StatusDashboard() {
  const { colors } = useTheme();
  const { batteryLevel, isCharging, isOnline } = useLiveStatus();

  return (
    <View style={styles.container}>
      <View style={styles.statRow}>
        <StatCard
          icon={isCharging ? 'flash' : 'battery-half'}
          value={batteryLevel != null ? `${Math.round(batteryLevel * 100)}%` : '—'}
          label={isCharging ? 'Charging' : 'Battery'}
          colors={colors}
          accent={isCharging ? colors.secondary : colors.primary}
        />
        <StatCard
          icon={isOnline ? 'cloud-done' : 'cloud-offline'}
          value={isOnline ? 'Online' : 'Offline'}
          label="Network"
          colors={colors}
          accent={isOnline ? colors.success : colors.danger}
        />
      </View>

      <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>ACTIVE MONITORS</Text>
      <View style={styles.grid}>
        {MONITORS.map((m) => (
          <View
            key={m.key}
            style={[styles.monitorCard, { borderColor: colors.surfaceBorder, backgroundColor: colors.surface }]}
          >
            <Ionicons name={m.icon} size={18} color={colors.primary} />
            <Text style={[styles.monitorLabel, { color: colors.textSecondary }]} numberOfLines={2}>
              {m.label}
            </Text>
            <View style={[styles.liveDot, { backgroundColor: colors.success }]} />
          </View>
        ))}
      </View>
    </View>
  );
}

function StatCard({ icon, value, label, colors, accent }) {
  return (
    <View style={[styles.statCard, { borderColor: colors.surfaceBorder, backgroundColor: colors.surface }]}>
      <Ionicons name={icon} size={20} color={accent} />
      <Text style={[styles.statValue, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingTop: 8 },
  statRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  statCard: { flex: 1, borderWidth: 1, borderRadius: 20, padding: 16 },
  statValue: { fontSize: 20, fontWeight: '700', marginTop: 10 },
  statLabel: { fontSize: 12, marginTop: 2 },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  monitorCard: {
    width: '31%',
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    minHeight: 84,
    justifyContent: 'space-between'
  },
  monitorLabel: { fontSize: 11, fontWeight: '600', marginTop: 8 },
  liveDot: { width: 6, height: 6, borderRadius: 3, position: 'absolute', top: 10, right: 10 }
});
