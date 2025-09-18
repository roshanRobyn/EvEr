import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';

const GradientBackground = ({ children, style }) => {
  const { theme } = useTheme();

  return (
    <LinearGradient
      colors={theme.backgroundGradient.colors}
      start={theme.backgroundGradient.start}
      end={theme.backgroundGradient.end}
      style={[{ flex: 1 }, style]}
    >
      {children}
    </LinearGradient>
  );
};

export default GradientBackground;