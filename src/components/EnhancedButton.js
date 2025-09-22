import { useRef } from 'react';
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
  const { theme } = useTheme();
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
      baseStyle.push([styles.primary, { backgroundColor: theme.buttonPrimary }]);
    } else if (variant === 'secondary') {
      baseStyle.push([styles.secondary, { 
        backgroundColor: theme.buttonSecondary,
        borderColor: theme.border 
      }]);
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
      baseStyle.push({ color: theme.textInverse }); // Charcoal on pumpkin
    } else if (variant === 'secondary') {
      baseStyle.push({ color: theme.textPrimary }); // Pumpkin on charcoal
    } else if (variant === 'ghost') {
      baseStyle.push({ color: theme.textPrimary }); // Pumpkin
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
  primary: {
    // Pumpkin background with charcoal text
    shadowColor: '#233d4d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  secondary: {
    // Charcoal background with pumpkin text and border
    borderWidth: 1,
    shadowColor: '#fe7f2d',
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
});

export default EnhancedButton;