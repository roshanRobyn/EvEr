import { useRef, useEffect } from 'react';
import { Animated, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const PageTransition = ({ children, isVisible = true, animationType = 'slideFromRight' }) => {
  const slideAnim = useRef(new Animated.Value(isVisible ? 0 : screenWidth)).current;
  const fadeAnim = useRef(new Animated.Value(isVisible ? 1 : 0)).current;
  const scaleAnim = useRef(new Animated.Value(isVisible ? 1 : 0.9)).current;

  useEffect(() => {
    if (isVisible) {
      // Animate in
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Animate out
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -screenWidth,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isVisible, slideAnim, fadeAnim, scaleAnim]);

  const getAnimationStyle = () => {
    switch (animationType) {
      case 'slideFromRight':
        return {
          transform: [{ translateX: slideAnim }],
          opacity: fadeAnim,
        };
      case 'slideFromLeft':
        return {
          transform: [{ translateX: slideAnim.interpolate({
            inputRange: [0, screenWidth],
            outputRange: [0, -screenWidth],
          }) }],
          opacity: fadeAnim,
        };
      case 'fade':
        return {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        };
      case 'slideUp':
        return {
          transform: [{ 
            translateY: slideAnim.interpolate({
              inputRange: [0, screenWidth],
              outputRange: [0, screenWidth],
            })
          }],
          opacity: fadeAnim,
        };
      default:
        return {
          transform: [{ translateX: slideAnim }],
          opacity: fadeAnim,
        };
    }
  };

  return (
    <Animated.View style={[{ flex: 1 }, getAnimationStyle()]}>
      {children}
    </Animated.View>
  );
};

export default PageTransition;