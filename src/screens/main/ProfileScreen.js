import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventsContext';
import { useTheme } from '../../contexts/ThemeContext';
import EventCard from '../../components/EventCard';
import GradientBackground from '../../components/GradientBackground';
import AnimatedCard from '../../components/AnimatedCard';
import TabScreenWrapper from '../../components/TabScreenWrapper';
import { colors, typography, spacing } from '../../styles/theme';

const ProfileScreen = ({ navigation }) => {
  const { user, userProfile, logout, updateUserProfile, isClubAdmin } = useAuth();
  const { getUserEvents } = useEvents();
  const { theme } = useTheme();
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [hostedEvents, setHostedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState({
    notifications: true,
    emailUpdates: true,
  });

  useEffect(() => {
    loadUserData();
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      // Load user events
      const userEvents = await getUserEvents(user.uid);
      
      const now = new Date();
      const registered = userEvents.registered.filter(event => 
        new Date(event.date.seconds * 1000) >= now
      );
      const past = userEvents.registered.filter(event => 
        new Date(event.date.seconds * 1000) < now
      );
      
      setRegisteredEvents(registered);
      setPastEvents(past);
      
      if (isClubAdmin()) {
        setHostedEvents(userEvents.hosted || []);
      }
      
      // Set preferences from user profile
      if (userProfile?.preferences) {
        setPreferences(userProfile.preferences);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          }
        }
      ]
    );
  };

  const updatePreference = async (key, value) => {
    try {
      const newPreferences = { ...preferences, [key]: value };
      setPreferences(newPreferences);
      await updateUserProfile({ preferences: newPreferences });
    } catch (error) {
      console.error('Error updating preferences:', error);
      Alert.alert('Error', 'Failed to update preferences');
    }
  };

  const ProfileHeader = () => (
    <AnimatedCard style={[styles.profileHeader, { backgroundColor: theme.cardBackgroundGlass }]}>
      <View style={styles.profileImageContainer}>
        {userProfile?.profilePicture ? (
          <Image 
            source={{ uri: userProfile.profilePicture }} 
            style={styles.profileImage}
          />
        ) : (
          <View style={[styles.profileImagePlaceholder, { backgroundColor: theme.cardBackground }]}>
            <Ionicons name="person" size={40} color={theme.textSecondary} />
          </View>
        )}
      </View>
      
      <View style={styles.profileInfo}>
        <Text style={[styles.profileName, { color: theme.textPrimary }]}>
          {userProfile?.displayName || user?.displayName || 'User'}
        </Text>
        <Text style={[styles.profileEmail, { color: theme.textSecondary }]}>
          {user?.email}
        </Text>
        <View style={styles.roleContainer}>
          <Text style={[styles.roleText, { 
            color: theme.accent, 
            backgroundColor: theme.purpleLight 
          }]}>
            {userProfile?.role === 'club_admin' ? 'Club Admin' : 'Student'}
          </Text>
          {userProfile?.clubAffiliation && (
            <Text style={[styles.clubText, { color: theme.textSecondary }]}>
              {userProfile.clubAffiliation}
            </Text>
          )}
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.editButton}
        onPress={() => navigation.navigate('EditProfile')}
      >
        <Ionicons name="create-outline" size={20} color={theme.accent} />
      </TouchableOpacity>
    </AnimatedCard>
  );

  const StatsSection = () => (
    <AnimatedCard style={[styles.statsSection, { backgroundColor: theme.cardBackgroundGlass }]}>
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: theme.accent }]}>{registeredEvents.length}</Text>
        <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Registered</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: theme.accent }]}>{pastEvents.length}</Text>
        <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Attended</Text>
      </View>
      {isClubAdmin() && (
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.accent }]}>{hostedEvents.length}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Hosted</Text>
        </View>
      )}
    </AnimatedCard>
  );

  const EventSection = ({ title, events, emptyMessage }) => (
    <View style={styles.eventSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {events.length > 3 && (
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {events.length === 0 ? (
        <View style={styles.emptySection}>
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      ) : (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.eventsScroll}
        >
          {events.slice(0, 3).map(event => (
            <View key={event.id} style={styles.eventCardContainer}>
              <EventCard
                event={event}
                onPress={() => navigation.navigate('EventDetails', { eventId: event.id })}
                compact
              />
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );

  const PreferencesSection = () => (
    <AnimatedCard style={styles.preferencesSection}>
      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Preferences</Text>
      
      <View style={styles.preferenceItem}>
        <View style={styles.preferenceInfo}>
          <Text style={[styles.preferenceTitle, { color: theme.textPrimary }]}>Push Notifications</Text>
          <Text style={[styles.preferenceDescription, { color: theme.textSecondary }]}>
            Receive notifications about event updates
          </Text>
        </View>
        <Switch
          value={preferences.notifications}
          onValueChange={(value) => updatePreference('notifications', value)}
          trackColor={{ false: theme.border, true: theme.accent }}
          thumbColor={theme.white}
        />
      </View>
      
      <View style={styles.preferenceItem}>
        <View style={styles.preferenceInfo}>
          <Text style={[styles.preferenceTitle, { color: theme.textPrimary }]}>Email Updates</Text>
          <Text style={[styles.preferenceDescription, { color: theme.textSecondary }]}>
            Receive email updates about events
          </Text>
        </View>
        <Switch
          value={preferences.emailUpdates}
          onValueChange={(value) => updatePreference('emailUpdates', value)}
          trackColor={{ false: theme.border, true: theme.accent }}
          thumbColor={theme.white}
        />
      </View>
    </AnimatedCard>
  );

  const MenuSection = () => (
    <AnimatedCard style={styles.menuSection}>
      <TouchableOpacity 
        style={[styles.menuItem, { borderBottomColor: theme.border }]}
        onPress={() => navigation.navigate('Settings')}
      >
        <Ionicons name="settings-outline" size={24} color={theme.accent} />
        <Text style={[styles.menuText, { color: theme.textPrimary }]}>Settings</Text>
        <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.menuItem, { borderBottomColor: theme.border }]}
        onPress={() => navigation.navigate('Help')}
      >
        <Ionicons name="help-circle-outline" size={24} color={theme.accent} />
        <Text style={[styles.menuText, { color: theme.textPrimary }]}>Help & Support</Text>
        <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.menuItem, { borderBottomColor: theme.border }]}
        onPress={() => navigation.navigate('About')}
      >
        <Ionicons name="information-circle-outline" size={24} color={theme.accent} />
        <Text style={[styles.menuText, { color: theme.textPrimary }]}>About</Text>
        <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.menuItem, styles.logoutItem]}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={24} color={colors.error} />
        <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
      </TouchableOpacity>
    </AnimatedCard>
  );

  return (
    <GradientBackground>
      <TabScreenWrapper>
        <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['top']}>
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshing={loading}
          onRefresh={loadUserData}
        >
          <ProfileHeader />
          <StatsSection />
          
          <EventSection
            title="Upcoming Events"
            events={registeredEvents}
            emptyMessage="No upcoming events registered"
          />
          
          <EventSection
            title="Past Events"
            events={pastEvents}
            emptyMessage="No past events attended"
          />
          
          {isClubAdmin() && (
            <EventSection
              title="My Hosted Events"
              events={hostedEvents}
              emptyMessage="No events hosted yet"
            />
          )}
          
          <PreferencesSection />
          <MenuSection />
        </ScrollView>
      </SafeAreaView>
      </TabScreenWrapper>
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profileImageContainer: {
    marginRight: spacing.md,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: typography.h2.fontSize,
    fontWeight: typography.h2.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.primary,
    fontWeight: '600',
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  clubText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  editButton: {
    padding: spacing.sm,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: typography.bodySmall.fontSize,
  },
  eventSection: {
    marginVertical: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
  },
  seeAllText: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  emptySection: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  eventsScroll: {
    paddingHorizontal: spacing.md,
  },
  eventCardContainer: {
    width: 280,
    marginRight: spacing.sm,
  },
  preferencesSection: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    paddingVertical: spacing.md,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  preferenceInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  preferenceTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  preferenceDescription: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  menuSection: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuText: {
    flex: 1,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    marginLeft: spacing.md,
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: colors.error,
  },
});

export default ProfileScreen;