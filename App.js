import React, { useState } from 'react';
import { Animated, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AlertProvider } from './context/AlertContext';

import Header from './components/Header';
import StatusDashboard from './components/StatusDashboard';

// 🟢 বকা দেওয়ার ওভারলে চালু আছে
import GlassAlertOverlay from './components/GlassAlertOverlay';

// 🟢 AboutSheet-এর ইমপোর্ট লাইনটিও চালু করে দিলাম
import AboutSheet from './components/AboutSheet';

// 🟢 সেন্সরগুলো চালু আছে
import useBossyMonitors from './hooks/useBossyMonitors';

function AppContent() {
  const { colors, isDark, fade } = useTheme();
  const [aboutVisible, setAboutVisible] = useState(false);

  // 🟢 সেন্সরগুলো কাজ করা শুরু করবে
  useBossyMonitors();

  return (
    <Animated.View style={{ flex: 1, opacity: fade, backgroundColor: colors.background }}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <LinearGradient
        colors={isDark ? ['#0a0e1a', '#070b14', '#05070d'] : ['#eef2fb', '#f7f9fd', '#ffffff']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safe}>
        <Header onOpenAbout={() => setAboutVisible(true)} />

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
            Your phone is being watched. <Text style={{ color: colors.primary }}>Lovingly.</Text>
          </Text>
          <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
            11 sensors. Zero chill. Bossy alerts will interrupt your doomscrolling
            whether you like it or not.
          </Text>

          {/* 🟢 ড্যাশবোর্ড চালু আছে */}
          <StatusDashboard />
        </ScrollView>
      </SafeAreaView>

      {/* 🟢 বকা দেওয়ার ওভারলে চালু করা হলো */}
      <GlassAlertOverlay />
      
      {/* 🟢 AboutSheet চালু করা হলো */}
      <AboutSheet visible={aboutVisible} onClose={() => setAboutVisible(false)} />
    </Animated.View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AlertProvider>
          <AppContent />
        </AlertProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scrollContent: { paddingBottom: 60 },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
    paddingHorizontal: 20,
    marginBottom: 10
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 20,
    marginBottom: 28
  }
});