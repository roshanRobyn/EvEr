import React from 'react';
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
    <View style={styles.faqItem}>
      <Text style={styles.faqQuestion}>{question}</Text>
      <Text style={styles.faqAnswer}>{answer}</Text>
    </View>
  );

  const ContactItem = ({ title, subtitle, icon, onPress }) => (
    <TouchableOpacity style={styles.contactItem} onPress={onPress}>
      <Ionicons name={icon} size={24} color={colors.primary} />
      <View style={styles.contactText}>
        <Text style={styles.contactTitle}>{title}</Text>
        <Text style={styles.contactSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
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
          <Text style={styles.sectionTitle}>Contact Us</Text>
          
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
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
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
        </View>

        {/* Features Guide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Features</Text>
          
          <View style={styles.featureItem}>
            <Ionicons name="home-outline" size={20} color={colors.primary} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Home</Text>
              <Text style={styles.featureDescription}>
                Browse upcoming events and get personalized recommendations
              </Text>
            </View>
          </View>
          
          <View style={styles.featureItem}>
            <Ionicons name="search-outline" size={20} color={colors.primary} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Explore</Text>
              <Text style={styles.featureDescription}>
                Search and filter events by category, date, and location
              </Text>
            </View>
          </View>
          
          <View style={styles.featureItem}>
            <Ionicons name="person-outline" size={20} color={colors.primary} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Profile</Text>
              <Text style={styles.featureDescription}>
                View your registered events, attendance history, and preferences
              </Text>
            </View>
          </View>
          
          <View style={styles.featureItem}>
            <Ionicons name="settings-outline" size={20} color={colors.primary} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Host Settings</Text>
              <Text style={styles.featureDescription}>
                Create and manage events, track attendance (Club Admins only)
              </Text>
            </View>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoTitle}>EvEi - Event Management</Text>
          <Text style={styles.appInfoText}>Version 1.0.0</Text>
          <Text style={styles.appInfoText}>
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
    color: colors.textPrimary,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  contactText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  contactTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  contactSubtitle: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  faqItem: {
    backgroundColor: colors.cardBackground,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  faqQuestion: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  faqAnswer: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.cardBackground,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  featureText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  featureTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  featureDescription: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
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
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  appInfoText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
});

export default HelpScreen;