/**
 * components/Header.js
 * -----------------------------------------------------------------------
 * Top bar: brand mark, EN/বাং language pill, dark/light toggle, and the
 * button that opens the About bottom sheet.
 * -----------------------------------------------------------------------
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Header({ onOpenAbout }) {
  const { language, toggleLanguage } = useLanguage();
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <View style={[styles.dot, { backgroundColor: colors.primary }]} />
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          BOSSY<Text style={{ color: colors.primary }}>.assistant</Text>
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={toggleLanguage}
          style={[styles.pill, { borderColor: colors.surfaceBorder }]}
          accessibilityLabel="Toggle language"
        >
          <Text style={[styles.pillText, { color: colors.primary }]}>
            {language === 'en' ? 'EN' : 'বাং'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={toggleTheme}
          style={[styles.iconBtn, { borderColor: colors.surfaceBorder }]}
          accessibilityLabel="Toggle theme"
        >
          <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={16} color={colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onOpenAbout}
          style={[styles.iconBtn, { borderColor: colors.surfaceBorder }]}
          accessibilityLabel="Open about screen"
        >
          <Ionicons name="person-outline" size={16} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  title: { fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1
  },
  pillText: { fontSize: 12, fontWeight: '700' },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
