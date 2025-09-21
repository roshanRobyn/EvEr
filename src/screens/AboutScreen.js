import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import GradientBackground from '../components/GradientBackground';
import AnimatedCard from '../components/AnimatedCard';
import { colors, typography, spacing } from '../styles/theme';

const AboutScreen = ({ navigation }) => {
  const { theme } = useTheme();
  
  const handleOpenGitHub = () => {
    Linking.openURL('https://github.com/your-repo/evei');
  };

  const handleOpenWebsite = () => {
    Linking.openURL('https://evei.app');
  };

  const handleContactDeveloper = () => {
    Linking.openURL('mailto:developer@evei.app');
  };

  const InfoItem = ({ label, value }) => (
    <View style={styles.infoItem}>
      <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.textPrimary }]}>{value}</Text>
    </View>
  );

  const LinkItem = ({ title, subtitle, icon, onPress }) => (
    <TouchableOpacity style={[styles.linkItem, { backgroundColor: theme.cardBackgroundGlass }]} onPress={onPress}>
      <Ionicons name={icon} size={24} color={theme.accent} />
      <View style={styles.linkText}>
        <Text style={[styles.linkTitle, { color: theme.textPrimary }]}>{title}</Text>
        <Text style={[styles.linkSubtitle, { color: theme.textSecondary }]}>{subtitle}</Text>
      </View>
      <Ionicons name="open-outline" size={20} color={theme.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="calendar" size={64} color={colors.cardBackground} />
          </View>
          <Text style={styles.appName}>EvEi</Text>
          <Text style={styles.appTagline}>Event Management Made Simple</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        {/* App Description */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>About EvEi</Text>
          <AnimatedCard style={styles.descriptionCard}>
            <Text style={[styles.description, { color: theme.textPrimary }]}>
              EvEi is a comprehensive event management system that integrates Discord bot functionality 
              with a mobile application for seamless event discovery, registration, and attendance tracking.
            </Text>
            <Text style={[styles.description, { color: theme.textPrimary }]}>
              Designed specifically for student organizations and clubs, EvEi streamlines the entire 
              event lifecycle from creation to attendance tracking.
            </Text>
          </AnimatedCard>
        </View>

        {/* Key Features */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Key Features</Text>
          
          <AnimatedCard style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Ionicons name="search" size={20} color={colors.success} />
              <Text style={[styles.featureText, { color: theme.textPrimary }]}>Smart event discovery and filtering</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="qr-code" size={20} color={colors.success} />
              <Text style={[styles.featureText, { color: theme.textPrimary }]}>QR code attendance tracking</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="notifications" size={20} color={colors.success} />
              <Text style={[styles.featureText, { color: theme.textPrimary }]}>Real-time event notifications</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="people" size={20} color={colors.success} />
              <Text style={[styles.featureText, { color: theme.textPrimary }]}>Discord bot integration</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="analytics" size={20} color={colors.success} />
              <Text style={[styles.featureText, { color: theme.textPrimary }]}>Event analytics and reporting</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="shield-checkmark" size={20} color={colors.success} />
              <Text style={[styles.featureText, { color: theme.textPrimary }]}>Role-based access control</Text>
            </View>
          </AnimatedCard>
        </View>

        {/* App Information */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>App Information</Text>
          
          <AnimatedCard style={styles.infoCard}>
            <InfoItem label="Version" value="1.0.0" />
            <InfoItem label="Build" value="1" />
            <InfoItem label="Platform" value="React Native with Expo" />
            <InfoItem label="Backend" value="Firebase" />
            <InfoItem label="Release Date" value="August 2025" />
            <InfoItem label="Last Updated" value="August 23, 2025" />
          </AnimatedCard>
        </View>

        {/* Technology Stack */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Technology Stack</Text>
          
          <AnimatedCard style={styles.techStack}>
            <View style={styles.techItem}>
              <Text style={[styles.techCategory, { color: theme.textPrimary }]}>Frontend</Text>
              <Text style={[styles.techDetails, { color: theme.textSecondary }]}>React Native, Expo, React Navigation</Text>
            </View>
            
            <View style={styles.techItem}>
              <Text style={[styles.techCategory, { color: theme.textPrimary }]}>Backend</Text>
              <Text style={[styles.techDetails, { color: theme.textSecondary }]}>Firebase (Firestore, Auth, Functions)</Text>
            </View>
            
            <View style={styles.techItem}>
              <Text style={[styles.techCategory, { color: theme.textPrimary }]}>Bot</Text>
              <Text style={[styles.techDetails, { color: theme.textSecondary }]}>Python, discord.py, Google Gemini AI</Text>
            </View>
            
            <View style={styles.techItem}>
              <Text style={[styles.techCategory, { color: theme.textPrimary }]}>Hosting</Text>
              <Text style={[styles.techDetails, { color: theme.textSecondary }]}>Firebase Hosting, Render.com</Text>
            </View>
          </AnimatedCard>
        </View>

        {/* Links */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Links</Text>
          
          <AnimatedCard style={styles.sectionCard}>
            <LinkItem
              title="GitHub Repository"
              subtitle="View source code and contribute"
              icon="logo-github"
              onPress={handleOpenGitHub}
            />
            
            <LinkItem
              title="Official Website"
              subtitle="Learn more about EvEi"
              icon="globe-outline"
              onPress={handleOpenWebsite}
            />
            
            <LinkItem
              title="Contact Developer"
              subtitle="Get in touch with the development team"
              icon="mail-outline"
              onPress={handleContactDeveloper}
            />
          </AnimatedCard>
        </View>

        {/* Legal */}
        <View style={styles.legal}>
          <Text style={[styles.legalText, { color: theme.textSecondary }]}>
            © 2025 EvEi. All rights reserved.
          </Text>
          <Text style={[styles.legalText, { color: theme.textSecondary }]}>
            Made with ❤️ for student organizations
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  appName: {
    fontSize: typography.h1.fontSize + 8,
    fontWeight: 'bold',
    color: colors.cardBackground,
    marginBottom: spacing.xs,
  },
  appTagline: {
    fontSize: typography.body.fontSize,
    color: colors.cardBackground,
    opacity: 0.9,
    marginBottom: spacing.sm,
  },
  version: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.cardBackground,
    opacity: 0.8,
  },
  section: {
    marginVertical: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  sectionCard: {
    marginHorizontal: spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  descriptionCard: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginHorizontal: spacing.md,
  },
  description: {
    fontSize: typography.body.fontSize,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  featuresList: {
    marginHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  featureText: {
    fontSize: typography.body.fontSize,
    marginLeft: spacing.md,
  },
  infoCard: {
    marginHorizontal: spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 43, 226, 0.2)',
  },
  infoLabel: {
    fontSize: typography.body.fontSize,
  },
  infoValue: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
  },
  techStack: {
    marginHorizontal: spacing.md,
  },
  techItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 43, 226, 0.2)',
  },
  techCategory: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  techDetails: {
    fontSize: typography.bodySmall.fontSize,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 43, 226, 0.2)',
  },
  linkText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  linkTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  linkSubtitle: {
    fontSize: typography.bodySmall.fontSize,
  },
  legal: {
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  legalText: {
    fontSize: typography.bodySmall.fontSize,
    textAlign: 'center',
    marginBottom: spacing.xs,
    opacity: 0.8,
  },
});

export default AboutScreen;