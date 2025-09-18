import { useRef, useEffect } from 'react';
import {
    Animated,
    TouchableOpacity,
    StyleSheet
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedCard = ({
    children,
    onPress,
    style,
    delay = 0,
    duration = 600
}) => {
    const { isDarkMode } = useTheme();
    const animatedValue = useRef(new Animated.Value(0)).current;
    const scaleValue = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: 1,
            duration,
            delay,
            useNativeDriver: true,
        }).start();
    }, [animatedValue, duration, delay]);

    const handlePressIn = () => {
        Animated.spring(scaleValue, {
            toValue: 0.98,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    const animatedStyle = {
        opacity: animatedValue,
        transform: [
            {
                translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                }),
            },
            { scale: scaleValue }
        ],
    };

    const cardStyle = [
        styles.card,
        isDarkMode && styles.darkCard,
        style,
    ];

    if (onPress) {
        return (
            <TouchableOpacity
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={onPress}
                activeOpacity={0.9}
            >
                <Animated.View style={[cardStyle, animatedStyle]}>
                    {children}
                </Animated.View>
            </TouchableOpacity>
        );
    }

    return (
        <Animated.View style={[cardStyle, animatedStyle]}>
            {children}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    darkCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 0,
        shadowColor: 'rgba(138, 43, 226, 0.2)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
    },
});

export default AnimatedCard;