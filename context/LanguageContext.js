/**
 * context/LanguageContext.js
 * -----------------------------------------------------------------------
 * Tracks the active UI language ('en' | 'bn') and persists the choice
 * with AsyncStorage so it survives app restarts. Every other part of
 * the app (alert messages, About sheet) reads `language` from here.
 * -----------------------------------------------------------------------
 */
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'bossy-language';
const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en'); // 'en' | 'bn'

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved === 'en' || saved === 'bn') setLanguage(saved);
    });
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'bn' : 'en';
      AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {
        // Non-fatal — worst case the preference just isn't remembered.
      });
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
};
