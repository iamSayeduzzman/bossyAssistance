/**
 * context/ThemeContext.js
 * -----------------------------------------------------------------------
 * Holds the current color palette (dark by default) and exposes a
 * toggleTheme() that does a quick fade-out/fade-in instead of an
 * instant, jarring color swap.
 * -----------------------------------------------------------------------
 */
import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { DARK_COLORS, LIGHT_COLORS } from '../utils/theme';

const ThemeContext = createContext(undefined);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);
  // Shared opacity value used by App.js to wrap the whole app — animating
  // this from 1 -> 0 -> 1 around the state flip gives a smooth cross-fade.
  const fade = useRef(new Animated.Value(1)).current;

  const toggleTheme = useCallback(() => {
    Animated.timing(fade, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true
    }).start(() => {
      setIsDark((prev) => !prev);
      Animated.timing(fade, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true
      }).start();
    });
  }, [fade]);

  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors, fade }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
};
