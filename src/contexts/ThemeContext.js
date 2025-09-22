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

// Two-color theme: Charcoal (#233d4d) and Pumpkin (#fe7f2d)
// Both light and dark modes use the same color scheme for consistency
const twoColorTheme = {
  // Primary colors
  charcoal: '#233d4d',
  pumpkin: '#fe7f2d',
  
  // Main theme colors
  primary: '#fe7f2d', // Pumpkin
  primaryDark: '#e56b1a', // Darker pumpkin
  primaryLight: '#ff9a5a', // Lighter pumpkin
  
  // System colors using pumpkin variations
  success: '#ff9a5a',
  warning: '#fe7f2d',
  error: '#e56b1a',
  info: '#ff9a5a',
  
  // Text colors
  text: '#fe7f2d', // Pumpkin
  textPrimary: '#fe7f2d', // Pumpkin
  textSecondary: '#ff9a5a', // Lighter pumpkin
  textInverse: '#233d4d', // Charcoal for pumpkin backgrounds
  
  // Background colors
  background: '#233d4d', // Charcoal
  backgroundGradient: {
    colors: ['#233d4d', '#1a2f3a'], // Charcoal gradient
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 }
  },
  
  // Card and surface colors
  cardBackground: '#2a4a5c', // Slightly lighter charcoal
  cardBackgroundGlass: 'rgba(42, 74, 92, 0.8)', // Semi-transparent charcoal
  
  // Interactive elements
  buttonPrimary: '#fe7f2d', // Pumpkin background
  buttonPrimaryText: '#233d4d', // Charcoal text
  buttonSecondary: '#233d4d', // Charcoal background
  buttonSecondaryText: '#fe7f2d', // Pumpkin text
  
  // Borders and effects
  border: 'rgba(254, 127, 45, 0.3)', // Pumpkin with opacity
  borderGlow: 'rgba(254, 127, 45, 0.6)', // Pumpkin glow
  overlay: 'rgba(35, 61, 77, 0.8)', // Charcoal overlay
  shadow: 'rgba(35, 61, 77, 0.3)', // Charcoal shadow
  
  // Legacy support
  white: '#fe7f2d', // Map to pumpkin
  black: '#233d4d', // Map to charcoal
  purple: '#fe7f2d', // Map to pumpkin
  purpleLight: 'rgba(254, 127, 45, 0.2)', // Pumpkin with opacity
  accent: '#fe7f2d', // Pumpkin accent
};

// Light theme uses the same two-color scheme
export const lightTheme = twoColorTheme;

// Dark theme also uses the same two-color scheme for consistency
export const darkTheme = twoColorTheme;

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