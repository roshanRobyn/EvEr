import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing } from '../styles/theme';

const LoginInfoScreen = ({ navigation }) => {
  const testAccounts = [
    {
      type: 'Club Admin',
      email: 'admin@evei.app',
      password: 'admin123',
      description: 'Full access to host settings, QR scanner, event management',
      icon: 'settings'
    },
    {
      type: 'Student',
      email: 'student@evei.app', 
      password: 'student123',
      description: 'Standard user access, event discovery and registration',
      icon: 'person'
    }
  ];

  const AccountCard = ({ account }) => (
    <View style={styles.accountCard}>
      <View style={styles.accountHeader}>
        <Ionicons name={account.icon} size={24} color={colors.primary} />
        <Text style={styles.accountType}>{account.type}</Text>
      </View>
      <View style={styles.credentialsContainer}>
        <Text style={styles.credentialLabel}>Email:</Text>
        <Text style={styles.credentialValue}>{account.email}</Text>
        <Text style={styles.credentialLabel}>Password:</Text>
        <Text style={styles.credentialValue}>{account.password}</Text>
      </View>
      <Text style={styles.accountDescription}>{account.description}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Test Login Credentials</Text>
        <Text style={styles.headerSubtitle}>
          Use these accounts to test different user roles
        </Text>
      </View>

      <View style={styles.content}>
        {testAccounts.map((account, index) => (
          <AccountCard key={index} account={account} />
        ))}

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={colors.info} />
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Demo Mode</Text>
            <Text style={styles.infoDescription}>
              The app is currently running in demo mode with sample data. 
              You can test all features including QR code scanning (manual entry), 
              event management, and role-based access control.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => navigation.navigate('Welcome')}
        >
          <Text style={styles.continueButtonText}>Continue to App</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
    color: colors.cardBackground,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: typography.body.fontSize,
    color: colors.cardBackground,
    opacity: 0.9,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  accountCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  accountType: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
  credentialsContainer: {
    backgroundColor: colors.background,
    padding: spacing.sm,
    borderRadius: 8,
    marginBottom: spacing.sm,
  },
  credentialLabel: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  credentialValue: {
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    fontFamily: 'monospace',
    marginBottom: spacing.xs,
  },
  accountDescription: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
  },
  infoText: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  infoTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  infoDescription: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    padding: spacing.md,
  },
  continueButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    color: colors.cardBackground,
    fontSize: typography.button.fontSize,
    fontWeight: typography.button.fontWeight,
  },
});

export default LoginInfoScreen;