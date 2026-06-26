/**
 * utils/theme.js
 * -----------------------------------------------------------------------
 * Centralized color tokens — change these and the whole app re-themes.
 * DARK_COLORS is the default "dark space + neon cyan" cyberpunk look;
 * LIGHT_COLORS is a softer alternative for the in-app theme toggle.
 * -----------------------------------------------------------------------
 */

export const DARK_COLORS = {
  background: '#070b14',
  surface: 'rgba(255,255,255,0.06)',
  surfaceBorder: 'rgba(255,255,255,0.12)',
  primary: '#22d3ee',
  primaryGlow: 'rgba(34,211,238,0.45)',
  secondary: '#fbbf24',
  danger: '#f87171',
  success: '#34d399',
  textPrimary: '#e7eaf1',
  textSecondary: '#9aa3b5',
  textMuted: '#6b7385'
};

export const LIGHT_COLORS = {
  background: '#f3f5fb',
  surface: 'rgba(255,255,255,0.7)',
  surfaceBorder: 'rgba(15,23,42,0.1)',
  primary: '#0891b2',
  primaryGlow: 'rgba(8,145,178,0.25)',
  secondary: '#d97706',
  danger: '#dc2626',
  success: '#059669',
  textPrimary: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#94a3b8'
};
