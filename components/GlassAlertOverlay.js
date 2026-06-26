/**
 * components/GlassAlertOverlay.js
 * -----------------------------------------------------------------------
 * Renders `current` from AlertContext as a glassmorphic toast that
 * spring-slides in from the top, auto-dismisses after 6s, and can also
 * be swiped up or tapped (X) to dismiss early. Replaces native
 * Alert.alert entirely.
 * -----------------------------------------------------------------------
 */
import React, { useEffect, useRef } from 'react';
import { Animated, PanResponder, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useAlert } from '../context/AlertContext';
import { useTheme } from '../context/ThemeContext';

const AUTO_DISMISS_MS = 6000;

const CATEGORY_ICONS = {
  charging: 'flash',
  brightness: 'sunny',
  hydration: 'water',
  nightOwl: 'moon',
  posture: 'body',
  pedometer: 'walk',
  angryBattery: 'battery-dead',
  volume: 'volume-high',
  overheating: 'thermometer',
  doomscrolling: 'phone-portrait',
  offline: 'cloud-offline'
};

export default function GlassAlertOverlay() {
  const { current, dismissAlert } = useAlert();
  const { colors, isDark } = useTheme();
  const translateY = useRef(new Animated.Value(-200)).current;
  const dismissTimer = useRef(null);

  const close = () => {
    clearTimeout(dismissTimer.current);
    Animated.timing(translateY, {
      toValue: -200,
      duration: 220,
      useNativeDriver: true
    }).start(() => dismissAlert());
  };

  useEffect(() => {
    if (current) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 14,
        stiffness: 140,
        mass: 0.9
      }).start();

      dismissTimer.current = setTimeout(close, AUTO_DISMISS_MS);
    }
    return () => clearTimeout(dismissTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dy) > 6,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dy < 0) translateY.setValue(gesture.dy);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy < -40) {
          close();
        } else {
          Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
        }
      }
    })
  ).current;

  if (!current) return null;

  return (
    <Animated.View
      style={[styles.wrapper, { transform: [{ translateY }] }]}
      {...panResponder.panHandlers}
    >
      <BlurView intensity={60} tint={isDark ? 'dark' : 'light'} style={styles.blur}>
        <View style={[styles.card, { borderColor: colors.primaryGlow }]}>
          <View style={[styles.iconCircle, { borderColor: colors.primary }]}>
            <Ionicons
              name={CATEGORY_ICONS[current.category] || 'alert-circle'}
              size={20}
              color={colors.primary}
            />
          </View>
          <Text style={[styles.message, { color: colors.textPrimary }]} numberOfLines={4}>
            {current.message}
          </Text>
          <TouchableOpacity onPress={close} style={styles.closeBtn} hitSlop={10}>
            <Ionicons name="close" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    zIndex: 999
  },
  blur: { borderRadius: 20, overflow: 'hidden' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  message: { flex: 1, fontSize: 13.5, lineHeight: 19, fontWeight: '500' },
  closeBtn: { marginLeft: 8, padding: 4 }
});
