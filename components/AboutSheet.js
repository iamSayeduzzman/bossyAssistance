/**
 * components/AboutSheet.js
 * -----------------------------------------------------------------------
 * Swipeable bottom sheet (spring physics) showing the developer's
 * profile as a glassmorphic "ID card". Drag down or tap the backdrop
 * to dismiss. Content is fully language-aware via PROFILE[language].
 * -----------------------------------------------------------------------
 */
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Linking,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../utils/profile';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.85;

export default function AboutSheet({ visible, onClose }) {
  const { language } = useLanguage();
  const { colors, isDark } = useTheme();
  const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;
  const profile = PROFILE[language];

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: visible ? 0 : SHEET_HEIGHT,
      useNativeDriver: true,
      damping: 16,
      stiffness: 120,
      mass: 0.9
    }).start();
  }, [visible, translateY]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 6,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 100) {
          onClose();
        } else {
          Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
        }
      }
    })
  ).current;

  const openLink = (url) => Linking.openURL(url).catch(() => {});

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents={visible ? 'auto' : 'none'}>
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />

      <Animated.View style={[styles.sheet, { height: SHEET_HEIGHT, transform: [{ translateY }] }]}>
        <BlurView intensity={80} tint={isDark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
        <View
          style={[
            styles.content,
            { backgroundColor: isDark ? 'rgba(7,11,20,0.55)' : 'rgba(255,255,255,0.55)' }
          ]}
        >
          <View {...panResponder.panHandlers} style={styles.handleArea}>
            <View style={[styles.handle, { backgroundColor: colors.surfaceBorder }]} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <View style={[styles.idCard, { borderColor: colors.primary }]}>
              <View style={[styles.avatar, { borderColor: colors.primary }]}>
                <Text style={[styles.avatarText, { color: colors.primary }]}>SE</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, { color: colors.textPrimary }]}>Sayeduzzman Emon</Text>
                <Text style={[styles.role, { color: colors.primary }]}>Full-Stack Web Developer</Text>
                <View style={[styles.badge, { borderColor: colors.success }]}>
                  <View style={[styles.dot, { backgroundColor: colors.success }]} />
                  <Text style={[styles.badgeText, { color: colors.success }]}>{profile.availability}</Text>
                </View>
              </View>
            </View>

            <Text style={[styles.heading, { color: colors.textPrimary }]}>{profile.heading}</Text>
            {profile.paragraphs.map((p, i) => (
              <Text key={i} style={[styles.paragraph, { color: colors.textSecondary }]}>
                {p}
              </Text>
            ))}

            <View style={[styles.divider, { backgroundColor: colors.surfaceBorder }]} />

            <ContactRow icon="location" label={profile.location} colors={colors} />
            <ContactRow
              icon="mail"
              label={profile.email}
              colors={colors}
              onPress={() => openLink(`mailto:${profile.email}`)}
            />
            <ContactRow
              icon="call"
              label={profile.phone}
              colors={colors}
              onPress={() => openLink(`tel:${profile.phone.replace(/\s+/g, '')}`)}
            />
            <ContactRow icon="logo-github" label="GitHub" colors={colors} onPress={() => openLink(profile.github)} />
            <ContactRow
              icon="logo-linkedin"
              label="LinkedIn"
              colors={colors}
              onPress={() => openLink(profile.linkedin)}
            />
            <ContactRow
              icon="logo-facebook"
              label="Facebook"
              colors={colors}
              onPress={() => openLink(profile.facebook)}
            />
          </ScrollView>
        </View>
      </Animated.View>
    </View>
  );
}

function ContactRow({ icon, label, colors, onPress }) {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper onPress={onPress} style={styles.contactRow} activeOpacity={0.7}>
      <Ionicons name={icon} size={18} color={colors.primary} style={{ width: 26 }} />
      <Text style={[styles.contactText, { color: colors.textSecondary }]}>{label}</Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden'
  },
  content: { flex: 1 },
  handleArea: { paddingVertical: 12, alignItems: 'center' },
  handle: { width: 44, height: 5, borderRadius: 3 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
  idCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 24
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarText: { fontWeight: '700', fontSize: 18 },
  name: { fontSize: 17, fontWeight: '700' },
  role: { fontSize: 12.5, fontWeight: '600', marginTop: 2, marginBottom: 6 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start'
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  paragraph: { fontSize: 14, lineHeight: 22, marginBottom: 14 },
  divider: { height: 1, marginVertical: 12 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 4 },
  contactText: { fontSize: 14, marginLeft: 6 }
});
