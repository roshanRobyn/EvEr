import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Animated
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../contexts/ThemeContext';
import EnhancedButton from '../../components/EnhancedButton';

const WelcomeScreen = ({ navigation }) => {
  const { theme, isDarkMode } = useTheme();

  return (
    <LinearGradient
      colors={theme.backgroundGradient.colors}
      start={theme.backgroundGradient.start}
      end={theme.backgroundGradient.end}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>🎉</Text>
            <Text style={[styles.appName, { color: theme.white }]}>EvEi</Text>
            <Text style={[styles.tagline, { color: theme.white }]}>
              Event Management Made Simple
            </Text>
          </View>

          <View style={styles.descriptionContainer}>
            <Text style={[styles.description, { color: theme.white }]}>
              Discover campus events, register with one tap, and never miss out on what's happening around you.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <EnhancedButton
              title="Sign In"
              variant="primary"
              onPress={() => navigation.navigate('Login')}
              style={styles.button}
            />

            <EnhancedButton
              title="Create Account"
              variant="secondary"
              onPress={() => navigation.navigate('Register')}
              style={styles.button}
            />
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
    paddingTop: 80,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  logoText: {
    fontSize: 80,
    marginBottom: 10,
  },
  appName: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
    opacity: 0.9,
  },
  descriptionContainer: {
    marginVertical: 20,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
  },
  buttonContainer: {
    marginVertical: 40,
  },
  button: {
    marginBottom: 16,
  },
});

export default WelcomeScreen;