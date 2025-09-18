import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext({});

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Light theme colors
export const lightTheme = {
  primary: '#007AFF',
  primaryDark: '#0056CC',
  primaryLight: '#4DA3FF',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#5AC8FA',
  text: '#1C1C1E',
  textPrimary: '#1C1C1E',
  textSecondary: '#8E8E93',
  background: '#F2F2F7',
  backgroundGradient: {
    colors: ['#E3F2FD', '#F8F9FA'],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 }
  },
  cardBackground: '#FFFFFF',
  cardBackgroundGlass: 'rgba(255, 255, 255, 0.9)',
  border: '#E5E5EA',
  borderGlow: '#007AFF',
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(0, 0, 0, 0.1)',
  white: '#FFFFFF',
  black: '#000000',
  purple: '#007AFF',
  purpleLight: 'rgba(0, 122, 255, 0.1)',
  accent: '#007AFF',
};

// Dark theme colors - Enhanced with gradient and modern styling
export const darkTheme = {
  primary: '#0A84FF',
  primaryDark: '#0056CC',
  primaryLight: '#4DA3FF',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#64D2FF',
  text: '#FFFFFF',
  textPrimary: '#FFFFFF',
  textSecondary: '#B3B3B3',
  background: '#000000',
  backgroundGradient: {
    colors: ['#2D1B69', '#000000'],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 }
  },
  cardBackground: 'rgba(255, 255, 255, 0.05)',
  cardBackgroundGlass: 'rgba(255, 255, 255, 0.08)',
  border: 'rgba(138, 43, 226, 0.3)',
  borderGlow: 'rgba(138, 43, 226, 0.5)',
  overlay: 'rgba(0, 0, 0, 0.7)',
  shadow: 'rgba(0, 0, 0, 0.3)',
  white: '#FFFFFF',
  black: '#000000',
  purple: '#8A2BE2',
  purpleLight: 'rgba(138, 43, 226, 0.2)',
  accent: '#BB86FC',
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode
  const [loading, setLoading] = useState(true);

  // Load theme preference from storage
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      } else {
        // If no saved preference, default to dark and save it
        setIsDarkMode(true);
        await AsyncStorage.setItem('theme', 'dark');
      }
    } catch (error) {
      console.error('Error loading theme preference:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = async () => {
    try {
      const newTheme = !isDarkMode;
      setIsDarkMode(newTheme);
      await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  const value = {
    isDarkMode,
    theme,
    toggleTheme,
    loading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};