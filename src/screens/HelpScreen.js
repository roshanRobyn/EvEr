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

const HelpScreen = ({ navigation }) => {
  const { theme } = useTheme();
  
  const handleContactSupport = () => {
    Linking.openURL('mailto:support@evei.app?subject=EvEi App Support');
  };

  const handleOpenWebsite = () => {
    Linking.openURL('https://evei.app');
  };

  const FAQItem = ({ question, answer }) => (
    <View style={[styles.faqItem, { backgroundColor: theme.cardBackgroundGlass }]}>
      <Text style={[styles.faqQuestion, { color: theme.textPrimary }]}>{question}</Text>
      <Text style={[styles.faqAnswer, { color: theme.textSecondary }]}>{answer}</Text>
    </View>
  );

  const ContactItem = ({ title, subtitle, icon, onPress }) => (
    <TouchableOpacity style={[styles.contactItem, { backgroundColor: theme.cardBackgroundGlass }]} onPress={onPress}>
      <Ionicons name={icon} size={24} color={theme.accent} />
      <View style={styles.contactText}>
        <Text style={[styles.contactTitle, { color: theme.textPrimary }]}>{title}</Text>
        <Text style={[styles.contactSubtitle, { color: theme.textSecondary }]}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Help & Support</Text>
          <Text style={styles.headerSubtitle}>
            Get help with using EvEi and managing events
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Contact Us</Text>
          
          <AnimatedCard style={styles.sectionCard}>
            <ContactItem
              title="Email Support"
              subtitle="Get help via email"
              icon="mail-outline"
              onPress={handleContactSupport}
            />
            
            <ContactItem
              title="Visit Website"
              subtitle="Learn more about EvEi"
              icon="globe-outline"
              onPress={handleOpenWebsite}
            />
          </AnimatedCard>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Frequently Asked Questions</Text>
          
          <AnimatedCard style={styles.sectionCard}>
          
          <FAQItem
            question="How do I register for an event?"
            answer="Navigate to the event details page and tap the 'Register Now' button. You'll receive a confirmation and QR code for attendance."
          />
          
          <FAQItem
            question="How does QR code check-in work?"
            answer="Event organizers can scan your QR code at the event venue to mark your attendance. The QR code is available in your registered events."
          />
          
          <FAQItem
            question="Can I cancel my event registration?"
            answer="Yes, you can cancel your registration from the event details page or your profile's registered events section."
          />
          
          <FAQItem
            question="How do I become a club admin?"
            answer="Club admin access is granted by system administrators. Contact support if you need admin privileges for your organization."
          />
          
          <FAQItem
            question="How do I create an event?"
            answer="Club admins can create events through the Host Settings tab or by posting in Discord channels monitored by the EvEi bot."
          />
          
          <FAQItem
            question="What if I forgot my password?"
            answer="Use the 'Forgot Password' link on the login screen to reset your password via email."
          />
          </AnimatedCard>
        </View>

        {/* Features Guide */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>App Features</Text>
          
          <AnimatedCard style={styles.sectionCard}>
          
          <View style={[styles.featureItem, { backgroundColor: theme.cardBackgroundGlass }]}>
            <Ionicons name="home-outline" size={20} color={theme.accent} />
            <View style={styles.featureText}>
              <Text style={[styles.featureTitle, { color: theme.textPrimary }]}>Home</Text>
              <Text style={[styles.featureDescription, { color: theme.textSecondary }]}>
                Browse upcoming events and get personalized recommendations
              </Text>
            </View>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: theme.cardBackgroundGlass }]}>
            <Ionicons name="search-outline" size={20} color={theme.accent} />
            <View style={styles.featureText}>
              <Text style={[styles.featureTitle, { color: theme.textPrimary }]}>Explore</Text>
              <Text style={[styles.featureDescription, { color: theme.textSecondary }]}>
                Search and filter events by category, date, and location
              </Text>
            </View>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: theme.cardBackgroundGlass }]}>
            <Ionicons name="person-outline" size={20} color={theme.accent} />
            <View style={styles.featureText}>
              <Text style={[styles.featureTitle, { color: theme.textPrimary }]}>Profile</Text>
              <Text style={[styles.featureDescription, { color: theme.textSecondary }]}>
                View your registered events, attendance history, and preferences
              </Text>
            </View>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: theme.cardBackgroundGlass }]}>
            <Ionicons name="settings-outline" size={20} color={theme.accent} />
            <View style={styles.featureText}>
              <Text style={[styles.featureTitle, { color: theme.textPrimary }]}>Host Settings</Text>
              <Text style={[styles.featureDescription, { color: theme.textSecondary }]}>
                Create and manage events, track attendance (Club Admins only)
              </Text>
            </View>
          </View>
          </AnimatedCard>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={[styles.appInfoTitle, { color: theme.textPrimary }]}>EvEi - Event Management</Text>
          <Text style={[styles.appInfoText, { color: theme.textSecondary }]}>Version 1.0.0</Text>
          <Text style={[styles.appInfoText, { color: theme.textSecondary }]}>
            Streamlining event discovery and management for student organizations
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
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 43, 226, 0.2)',
  },
  contactText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  contactTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  contactSubtitle: {
    fontSize: typography.bodySmall.fontSize,
  },
  faqItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 43, 226, 0.2)',
  },
  faqQuestion: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  faqAnswer: {
    fontSize: typography.body.fontSize,
    lineHeight: 22,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138, 43, 226, 0.2)',
  },
  featureText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  featureTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  featureDescription: {
    fontSize: typography.bodySmall.fontSize,
    lineHeight: 20,
  },
  appInfo: {
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  appInfoTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    marginBottom: spacing.sm,
  },
  appInfoText: {
    fontSize: typography.bodySmall.fontSize,
    textAlign: 'center',
    marginBottom: spacing.xs,
    opacity: 0.8,
  },
});

export default HelpScreen;