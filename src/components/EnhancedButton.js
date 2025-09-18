import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const EnhancedButton = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  style, 
  textStyle,
  disabled = false 
}) => {
  const { isDarkMode } = useTheme();
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    if (variant === 'primary') {
      baseStyle.push(isDarkMode ? styles.primaryDark : styles.primaryLight);
    } else if (variant === 'secondary') {
      baseStyle.push(isDarkMode ? styles.secondaryDark : styles.secondaryLight);
    } else if (variant === 'ghost') {
      baseStyle.push(styles.ghost);
    }

    if (disabled) {
      baseStyle.push(styles.disabled);
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];
    
    if (variant === 'primary') {
      baseStyle.push(isDarkMode ? styles.primaryTextDark : styles.primaryTextLight);
    } else if (variant === 'secondary') {
      baseStyle.push(isDarkMode ? styles.secondaryTextDark : styles.secondaryTextLight);
    } else if (variant === 'ghost') {
      baseStyle.push(isDarkMode ? styles.ghostTextDark : styles.ghostTextLight);
    }

    return baseStyle;
  };

  const animatedStyle = {
    transform: [{ scale: scaleValue }],
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      activeOpacity={0.9}
    >
      <Animated.View style={[getButtonStyle(), animatedStyle, style]}>
        <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  primaryLight: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  primaryDark: {
    backgroundColor: '#FFFFFF',
    shadowColor: 'rgba(138, 43, 226, 0.5)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  secondaryLight: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  secondaryDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(138, 43, 226, 0.5)',
    shadowColor: 'rgba(138, 43, 226, 0.3)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryTextLight: {
    color: '#FFFFFF',
  },
  primaryTextDark: {
    color: '#000000',
  },
  secondaryTextLight: {
    color: '#007AFF',
  },
  secondaryTextDark: {
    color: '#FFFFFF',
  },
  ghostTextLight: {
    color: '#007AFF',
  },
  ghostTextDark: {
    color: '#FFFFFF',
  },
});

export default EnhancedButton;