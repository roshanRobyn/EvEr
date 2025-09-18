import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useEvents } from '../contexts/EventsContext';
import { colors, typography, spacing } from '../styles/theme';

const DevelopmentScreen = ({ navigation }) => {
  const { user, userRole, isAuthenticated, isClubAdmin } = useAuth();
  const { events, loading } = useEvents();

  const InfoCard = ({ title, value, icon }) => (
    <View style={styles.infoCard}>
      <Ionicons name={icon} size={24} color={colors.primary} />
      <View style={styles.infoContent}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>EvEi Development Mode</Text>
          <Text style={styles.headerSubtitle}>
            App is running successfully with mock data
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Authentication Status</Text>
          <InfoCard
            title="User Status"
            value={isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
            icon={isAuthenticated ? 'checkmark-circle' : 'close-circle'}
          />
          <InfoCard
            title="User Role"
            value={userRole || 'Not Set'}
            icon="person"
          />
          <InfoCard
            title="User Email"
            value={user?.email || 'Not Available'}
            icon="mail"
          />
          <InfoCard
            title="Club Admin"
            value={isClubAdmin() ? 'Yes' : 'No'}
            icon="settings"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Events Data</Text>
          <InfoCard
            title="Events Loading"
            value={loading ? 'Loading...' : 'Loaded'}
            icon="refresh"
          />
          <InfoCard
            title="Events Count"
            value={events.length.toString()}
            icon="calendar"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Navigation Test</Text>
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Ionicons name="home" size={20} color={colors.cardBackground} />
            <Text style={styles.testButtonText}>Go to Home</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => navigation.navigate('Explore')}
          >
            <Ionicons name="search" size={20} color={colors.cardBackground} />
            <Text style={styles.testButtonText}>Go to Explore</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person" size={20} color={colors.cardBackground} />
            <Text style={styles.testButtonText}>Go to Profile</Text>
          </TouchableOpacity>
          
          {isClubAdmin() && (
            <TouchableOpacity
              style={styles.testButton}
              onPress={() => navigation.navigate('Host')}
            >
              <Ionicons name="settings" size={20} color={colors.cardBackground} />
              <Text style={styles.testButtonText}>Go to Host Settings</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Development Notes</Text>
          <View style={styles.noteCard}>
            <Text style={styles.noteText}>
              • Firebase is running in mock mode for development
            </Text>
            <Text style={styles.noteText}>
              • QR Scanner uses manual entry for testing
            </Text>
            <Text style={styles.noteText}>
              • All navigation screens are implemented
            </Text>
            <Text style={styles.noteText}>
              • Authentication system is functional
            </Text>
            <Text style={styles.noteText}>
              • Events system is ready for real data
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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
    padding: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
  },
  infoContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  infoTitle: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    marginBottom: spacing.sm,
  },
  testButtonText: {
    color: colors.cardBackground,
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  noteCard: {
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
  },
  noteText: {
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    lineHeight: 22,
  },
});

export default DevelopmentScreen;