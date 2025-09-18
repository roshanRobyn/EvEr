import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image
} from 'react-native';
import { useAuth } from '../../contexts/FirebaseAuthContext';
import GoogleSignInButton from '../../components/GoogleSignInButton';
import { colors, typography, spacing } from '../../styles/theme';

const GoogleLoginScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle } = useAuth();

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const result = await signInWithGoogle();
      
      if (result.success) {
        // Navigation will be handled by AuthContext state change
        console.log('✅ Google Sign-In successful');
      } else {
        Alert.alert('Sign-In Failed', result.error || 'Please try again');
      }
    } catch (error) {
      console.error('❌ Google Sign-In error:', error);
      Alert.alert('Error', 'Failed to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo/Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🎉</Text>
          <Text style={styles.title}>Welcome to EvEi</Text>
          <Text style={styles.subtitle}>
            Discover and register for amazing campus events
          </Text>
        </View>

        {/* Sign-in Section */}
        <View style={styles.signInSection}>
          <Text style={styles.signInTitle}>Sign in to continue</Text>
          <Text style={styles.signInSubtitle}>
            Use your Gmail account to access events and register
          </Text>
          
          <GoogleSignInButton
            onPress={handleGoogleSignIn}
            loading={loading}
            style={styles.googleButton}
          />
        </View>

        {/* Features */}
        <View style={styles.features}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📅</Text>
            <Text style={styles.featureText}>Browse Events</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>✅</Text>
            <Text style={styles.featureText}>Easy Registration</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📱</Text>
            <Text style={styles.featureText}>QR Check-in</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By signing in, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.large,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.extraLarge * 2,
  },
  logo: {
    fontSize: 64,
    marginBottom: spacing.medium,
  },
  title: {
    fontSize: typography.sizes.extraLarge,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.small,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.sizes.medium,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  signInSection: {
    alignItems: 'center',
    marginVertical: spacing.large,
  },
  signInTitle: {
    fontSize: typography.sizes.large,
    fontWeight: typography.weights.semiBold,
    color: colors.text.primary,
    marginBottom: spacing.small,
  },
  signInSubtitle: {
    fontSize: typography.sizes.medium,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.large,
    lineHeight: 20,
  },
  googleButton: {
    width: '100%',
    maxWidth: 300,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: spacing.large,
  },
  feature: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: spacing.small,
  },
  featureText: {
    fontSize: typography.sizes.small,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: typography.weights.medium,
  },
  footer: {
    marginBottom: spacing.large,
  },
  footerText: {
    fontSize: typography.sizes.small,
    color: colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default GoogleLoginScreen;