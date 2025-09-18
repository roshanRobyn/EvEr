import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const LoadingState = ({ message = 'Loading...' }) => {
  const { theme, isDarkMode } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
      <ActivityIndicator 
        size="large" 
        color={isDarkMode ? theme.accent : "#007AFF"} 
      />
      <Text style={[styles.message, { color: theme.textPrimary }]}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    marginTop: 16,
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default LoadingState;