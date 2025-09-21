import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  Share,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useEvents } from '../contexts/EventsContext';
import { useTheme } from '../contexts/ThemeContext';
import GradientBackground from '../components/GradientBackground';
import AnimatedCard from '../components/AnimatedCard';
import { colors, typography, spacing } from '../styles/theme';

const EventDetailsScreen = ({ route, navigation }) => {
  const { event: passedEvent, eventId } = route.params || {};
  const { user } = useAuth();
  const { getEventById, registerForEvent, unregisterFromEvent, checkRegistrationStatus } = useEvents();
  const { theme } = useTheme();

  const [event, setEvent] = useState(passedEvent || null);
  const [loading, setLoading] = useState(!passedEvent);
  const [registering, setRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    if (!passedEvent && eventId) {
      loadEventDetails();
    } else if (passedEvent) {
      checkRegistration();
    }
  }, [eventId, passedEvent]);

  const loadEventDetails = async () => {
    try {
      setLoading(true);

      // Load event details
      const eventData = await getEventById(eventId);
      setEvent(eventData);

      // Check registration status
      if (user) {
        const registrationStatus = await checkRegistrationStatus(eventId, user.uid);
        setIsRegistered(registrationStatus);
      }
    } catch (error) {
      console.error('Error loading event details:', error);
      Alert.alert('Error', 'Failed to load event details');
    } finally {
      setLoading(false);
    }
  };

  const checkRegistration = async () => {
    try {
      if (user && event) {
        const registrationStatus = await checkRegistrationStatus(event.id, user.uid);
        setIsRegistered(registrationStatus);
      }
    } catch (error) {
      console.error('Error checking registration:', error);
    }
  };

  const handleRegistration = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to register for events');
      return;
    }

    // Get the correct event ID
    const currentEventId = eventId || event?.id;
    console.log('🎯 Registration attempt:', { eventId, eventObjectId: event?.id, currentEventId });

    if (!currentEventId) {
      console.error('❌ No event ID found');
      Alert.alert('Error', 'Event ID not found');
      return;
    }

    try {
      setRegistering(true);

      if (isRegistered) {
        console.log('🔄 Unregistering from event:', currentEventId);
        await unregisterFromEvent(currentEventId, user.uid);
        setIsRegistered(false);
        Alert.alert('Success', 'You have been unregistered from this event');
      } else {
        console.log('✅ Registering for event:', currentEventId);
        await registerForEvent(currentEventId);
        setIsRegistered(true);
        Alert.alert('Success', 'You have been registered for this event!');
      }

      // Refresh event data to update registration count
      if (eventId) {
        loadEventDetails();
      } else {
        // If we have a passed event, just refresh the registration status
        checkRegistration();
      }
    } catch (error) {
      console.error('❌ Registration error:', error);

      // Handle specific error cases
      if (error.message === 'Already registered for this event') {
        Alert.alert('Already Registered', 'You are already registered for this event.');
        // Refresh registration status to sync UI
        checkRegistration();
      } else if (error.message === 'Event is full') {
        Alert.alert('Event Full', 'This event has reached its maximum capacity.');
      } else {
        Alert.alert('Error', 'Failed to process registration. Please try again.');
      }
    } finally {
      setRegistering(false);
    }
  };

  const handleShare = async () => {
    try {
      const shareContent = {
        message: `Check out this event: ${event.title || event.event_name || 'Event'}\n\nDate: ${event.date ? formatDate(event.date) : 'Date TBD'}\nVenue: ${event.venue || 'Venue TBD'}\n\nDescription: ${event.description || 'No description available'}`,
        title: event.title || event.event_name || 'Event',
      };

      await Share.share(shareContent);
    } catch (error) {
      console.error('Error sharing event:', error);
    }
  };

  const handleContactOrganizer = () => {
    if (event.organizer?.contact) {
      const phoneNumber = event.organizer.contact.replace(/[^\d]/g, '');
      Linking.openURL(`tel:${phoneNumber}`);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Date not available';

    let date;
    if (timestamp.seconds) {
      // Firestore timestamp
      date = new Date(timestamp.seconds * 1000);
    } else if (timestamp instanceof Date) {
      // Regular Date object
      date = timestamp;
    } else if (typeof timestamp === 'string' || typeof timestamp === 'number') {
      // String or number timestamp
      date = new Date(timestamp);
    } else {
      return 'Date not available';
    }

    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (timeString) => {
    // Assuming time is in HH:MM format
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const isEventPast = () => {
    if (!event || !event.date) return false;

    let eventDate;
    if (event.date.seconds) {
      // Firestore timestamp
      eventDate = new Date(event.date.seconds * 1000);
    } else if (event.date instanceof Date) {
      // Regular Date object
      eventDate = event.date;
    } else if (typeof event.date === 'string' || typeof event.date === 'number') {
      // String or number timestamp
      eventDate = new Date(event.date);
    } else {
      return false;
    }

    return eventDate < new Date();
  };

  const isEventFull = () => {
    if (!event) return false;
    return event.capacity && event.registrationCount >= event.capacity;
  };

  if (loading) {
    return (
      <GradientBackground>
        <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: theme.textPrimary }]}>Loading event details...</Text>
          </View>
        </SafeAreaView>
      </GradientBackground>
    );
  }

  if (!event) {
    return (
      <GradientBackground>
        <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={64} color={colors.error} />
            <Text style={[styles.errorTitle, { color: theme.textPrimary }]}>Event Not Found</Text>
            <Text style={[styles.errorText, { color: theme.textSecondary }]}>
              The event you're looking for doesn't exist or has been removed.
            </Text>
            <TouchableOpacity
              style={[styles.backButton, { backgroundColor: theme.accent }]}
              onPress={() => navigation.goBack()}
            >
              <Text style={[styles.backButtonText, { color: theme.white }]}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Hero Image */}
          {event.images && event.images.length > 0 && (
            <Image source={{ uri: event.images[0] }} style={styles.heroImage} />
          )}

          {/* Event Header */}
          <AnimatedCard style={styles.header}>
            <View style={styles.headerTop}>
              <View style={styles.titleContainer}>
                <Text style={[styles.title, { color: theme.textPrimary }]}>{event.title || event.event_name || 'Event Title'}</Text>
                <View style={styles.categoryContainer}>
                  <Text style={[styles.categoryText, {
                    color: theme.accent,
                    backgroundColor: theme.purpleLight
                  }]}>{event.category || event.type_of_event || 'General'}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
                <Ionicons name="share-outline" size={24} color={theme.accent} />
              </TouchableOpacity>
            </View>

            {/* Event Status */}
            <View style={styles.statusContainer}>
              {isEventPast() && (
                <View style={[styles.statusBadge, { backgroundColor: colors.textSecondary }]}>
                  <Text style={styles.statusText}>Past Event</Text>
                </View>
              )}
              {isEventFull() && !isEventPast() && (
                <View style={[styles.statusBadge, { backgroundColor: colors.error }]}>
                  <Text style={styles.statusText}>Full</Text>
                </View>
              )}
              {isRegistered && (
                <View style={[styles.statusBadge, { backgroundColor: colors.success }]}>
                  <Text style={styles.statusText}>Registered</Text>
                </View>
              )}
            </View>
          </AnimatedCard>

          {/* Event Info Cards */}
          <View style={styles.infoSection}>
            {/* Date & Time */}
            <AnimatedCard delay={100} style={styles.infoCard}>
              <Ionicons name="calendar-outline" size={24} color={theme.accent} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoTitle, { color: theme.textSecondary }]}>Date & Time</Text>
                <Text style={[styles.infoText, { color: theme.textPrimary }]}>{event.date ? formatDate(event.date) : 'Date not available'}</Text>
                <Text style={[styles.infoText, { color: theme.textPrimary }]}>{event.time ? formatTime(event.time) : 'Time not available'}</Text>
              </View>
            </AnimatedCard>

            {/* Location */}
            <AnimatedCard delay={200} style={styles.infoCard}>
              <Ionicons name="location-outline" size={24} color={theme.accent} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoTitle, { color: theme.textSecondary }]}>Location</Text>
                <Text style={[styles.infoText, { color: theme.textPrimary }]}>{event.venue || 'Venue not specified'}</Text>
              </View>
            </AnimatedCard>

            {/* Organizer */}
            <AnimatedCard delay={300} onPress={handleContactOrganizer} style={styles.infoCard}>
              <Ionicons name="person-outline" size={24} color={theme.accent} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoTitle, { color: theme.textSecondary }]}>Organizer</Text>
                <Text style={[styles.infoText, { color: theme.textPrimary }]}>{event.organizer?.name || 'Organizer not specified'}</Text>
                {event.organizer?.contact && (
                  <Text style={[styles.contactText, { color: theme.accent }]}>Tap to contact</Text>
                )}
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </AnimatedCard>

            {/* Capacity */}
            {event.capacity && (
              <AnimatedCard delay={400} style={styles.infoCard}>
                <Ionicons name="people-outline" size={24} color={theme.accent} />
                <View style={styles.infoContent}>
                  <Text style={[styles.infoTitle, { color: theme.textSecondary }]}>Capacity</Text>
                  <Text style={[styles.infoText, { color: theme.textPrimary }]}>
                    {event.registrationCount || 0} / {event.capacity} registered
                  </Text>
                </View>
              </AnimatedCard>
            )}
          </View>

          {/* Description */}
          <AnimatedCard delay={500} style={styles.descriptionSection}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>About This Event</Text>
            <Text style={[styles.description, { color: theme.textPrimary }]}>{event.description || 'No description available'}</Text>
          </AnimatedCard>

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <AnimatedCard delay={600} style={styles.tagsSection}>
              <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Tags</Text>
              <View style={styles.tagsContainer}>
                {event.tags.map((tag, index) => (
                  <View key={index} style={[styles.tag, { backgroundColor: theme.purpleLight }]}>
                    <Text style={[styles.tagText, { color: theme.accent }]}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </AnimatedCard>
          )}

          {/* Requirements */}
          {event.requirements && event.requirements.length > 0 && (
            <AnimatedCard delay={700} style={styles.requirementsSection}>
              <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Requirements</Text>
              {event.requirements.map((requirement, index) => (
                <View key={index} style={styles.requirementItem}>
                  <Ionicons name="checkmark-circle-outline" size={16} color={colors.success} />
                  <Text style={[styles.requirementText, { color: theme.textPrimary }]}>{requirement}</Text>
                </View>
              ))}
            </AnimatedCard>
          )}

          {/* Bottom spacing for fixed button */}
          <View style={styles.bottomSpacing} />
        </ScrollView>

        {/* Registration Button */}
        {!isEventPast() && (
          <View style={[styles.buttonContainer, { backgroundColor: theme.cardBackgroundGlass }]}>
            <TouchableOpacity
              style={[
                styles.registerButton,
                { backgroundColor: theme.accent },
                isRegistered && [styles.unregisterButton, { backgroundColor: colors.error }],
                (isEventFull() && !isRegistered) && [styles.disabledButton, { backgroundColor: colors.textSecondary }],
              ]}
              onPress={handleRegistration}
              disabled={registering || (isEventFull() && !isRegistered)}
            >
              <Text style={[
                styles.registerButtonText,
                { color: theme.white },
                isRegistered && styles.unregisterButtonText,
              ]}>
                {registering
                  ? 'Processing...'
                  : isRegistered
                    ? 'Unregister'
                    : isEventFull()
                      ? 'Event Full'
                      : 'Register Now'
                }
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  errorTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: typography.h2.fontWeight,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  errorText: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  backButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  backButtonText: {
    color: colors.cardBackground,
    fontWeight: '600',
  },
  heroImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  header: {
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  title: {
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  categoryContainer: {
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.primary,
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
    fontWeight: '600',
  },
  shareButton: {
    padding: spacing.sm,
  },
  statusContainer: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  statusText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.cardBackground,
    fontWeight: '600',
  },
  infoSection: {
    padding: spacing.md,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    marginBottom: spacing.sm,
    marginHorizontal: 0,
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
  infoText: {
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  contactText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.primary,
    fontWeight: '500',
  },
  descriptionSection: {
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  tagsSection: {
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagText: {
    fontSize: typography.bodySmall.fontSize,
    fontWeight: '600',
  },
  requirementsSection: {
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  requirementText: {
    fontSize: typography.body.fontSize,
    marginLeft: spacing.sm,
    flex: 1,
  },
  bottomSpacing: {
    height: 100,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  registerButton: {
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8A2BE2',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  unregisterButton: {
    backgroundColor: colors.error,
  },
  disabledButton: {
    backgroundColor: colors.textSecondary,
  },
  registerButtonText: {
    color: colors.cardBackground,
    fontSize: typography.button.fontSize,
    fontWeight: typography.button.fontWeight,
  },
  unregisterButtonText: {
    color: colors.cardBackground,
  },
});

export default EventDetailsScreen;