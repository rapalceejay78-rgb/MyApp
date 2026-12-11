import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LIGHT = {
  bg: '#f1f5f9', card: '#ffffff', text: '#0f172a', sub: '#64748b',
  border: '#e2e8f0', primary: '#1d3fd8', input: '#ffffff',
};
const DARK = {
  bg: '#0b1220', card: '#162033', text: '#f1f5f9', sub: '#94a3b8',
  border: '#263349', primary: '#4f6bff', input: '#1e2a40',
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('theme_dark')
      .then((value) => value && setDark(value === '1'))
      .catch((error) => console.error('Unable to load theme:', error));
  }, []);

  const setDarkMode = (value) => {
    setDark(value);
    AsyncStorage.setItem('theme_dark', value ? '1' : '0')
      .catch((error) => console.error('Unable to save theme:', error));
  };

  return (
    <ThemeContext.Provider value={{ dark, setDarkMode, colors: dark ? DARK : LIGHT }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
