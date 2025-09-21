import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  SafeAreaView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventsContext';
import { useTheme } from '../../contexts/ThemeContext';
import GradientBackground from '../../components/GradientBackground';
import AnimatedCard from '../../components/AnimatedCard';
import TabScreenWrapper from '../../components/TabScreenWrapper';
import QRCodeScanner from '../../components/QRCodeScanner';
import { colors, typography, spacing } from '../../styles/theme';

const HostSettingsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { getUserEvents, getEventRegistrations, recordAttendance, exportAttendanceData } = useEvents();
  const { theme } = useTheme();
  const [hostedEvents, setHostedEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    totalAttendance: 0,
    upcomingEvents: 0,
  });

  useEffect(() => {
    loadHostData();
  }, [user]);

  const loadHostData = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      // Load hosted events
      const userEvents = await getUserEvents(user.uid);
      const hosted = userEvents.hosted || [];
      setHostedEvents(hosted);
      
      // Calculate stats
      const now = new Date();
      const upcoming = hosted.filter(event => {
        if (!event.date) return false;
        const eventDate = event.date.seconds 
          ? new Date(event.date.seconds * 1000)
          : new Date(event.date);
        return eventDate >= now;
      });
      
      let totalRegistrations = 0;
      let totalAttendance = 0;
      
      for (const event of hosted) {
        totalRegistrations += event.registrationCount || 0;
        // You would need to implement attendance counting
        // totalAttendance += await getAttendanceCount(event.id);
      }
      
      setStats({
        totalEvents: hosted.length,
        totalRegistrations,
        totalAttendance,
        upcomingEvents: upcoming.length,
      });
    } catch (error) {
      console.error('Error loading host data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadEventRegistrations = async (eventId) => {
    try {
      const eventRegistrations = await getEventRegistrations(eventId);
      setRegistrations(eventRegistrations);
    } catch (error) {
      console.error('Error loading registrations:', error);
      Alert.alert('Error', 'Failed to load event registrations');
    }
  };

  const handleQRScan = async (data) => {
    try {
      // Parse QR code data (should contain eventId and userId)
      const qrData = JSON.parse(data);
      
      if (qrData.eventId && qrData.userId) {
        await recordAttendance(qrData.eventId, qrData.userId, 'qr_scan');
        Alert.alert('Success', 'Attendance recorded successfully');
        
        // Refresh registrations if viewing specific event
        if (selectedEvent && selectedEvent.id === qrData.eventId) {
          loadEventRegistrations(qrData.eventId);
        }
      } else {
        Alert.alert('Error', 'Invalid QR code');
      }
    } catch (error) {
      console.error('Error processing QR scan:', error);
      Alert.alert('Error', 'Failed to record attendance');
    } finally {
      setShowQRScanner(false);
    }
  };

  const handleExportData = async (eventId) => {
    try {
      Alert.alert(
        'Export Data',
        'Choose export format:',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'CSV', 
            onPress: () => exportData(eventId, 'csv')
          },
          { 
            text: 'Excel', 
            onPress: () => exportData(eventId, 'excel')
          }
        ]
      );
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  const exportData = async (eventId, format) => {
    try {
      const exportUrl = await exportAttendanceData(eventId, format);
      // Handle the export URL (open in browser, share, etc.)
      Alert.alert('Success', `Data exported successfully. Download link: ${exportUrl}`);
    } catch (error) {
      console.error('Error exporting data:', error);
      Alert.alert('Error', 'Failed to export data');
    }
  };

  const StatsCard = ({ title, value, icon, color = theme.accent }) => (
    <AnimatedCard style={styles.statsCard}>
      <View style={[styles.statsIcon, { backgroundColor: theme.purpleLight }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.statsInfo}>
        <Text style={[styles.statsValue, { color: theme.textPrimary }]}>{value}</Text>
        <Text style={[styles.statsTitle, { color: theme.textSecondary }]}>{title}</Text>
      </View>
    </AnimatedCard>
  );

  const EventManagementCard = ({ event }) => (
    <AnimatedCard 
      onPress={() => navigation.navigate('EventDetails', { eventId: event.id })}
      style={styles.eventCard}
    >
      {/* Event Image Placeholder */}
      <View style={styles.eventImageContainer}>
        <View style={[styles.eventImagePlaceholder, { backgroundColor: theme.cardBackground }]}>
          <Ionicons name="image-outline" size={32} color={theme.textSecondary} />
        </View>
        <View style={[styles.eventStatusBadge, { backgroundColor: theme.accent }]}>
          <Text style={[styles.eventStatusText, { color: theme.white }]}>{event.status || 'Active'}</Text>
        </View>
      </View>
      
      {/* Event Info */}
      <View style={styles.eventCardContent}>
        <Text style={[styles.eventCardTitle, { color: theme.textPrimary }]} numberOfLines={2}>
          {event.event_name || event.title}
        </Text>
        <View style={styles.eventCardMeta}>
          <View style={styles.eventCardMetaItem}>
            <Ionicons name="calendar-outline" size={16} color={theme.accent} />
            <Text style={[styles.eventCardMetaText, { color: theme.textSecondary }]}>
              {event.date && event.date.seconds 
                ? new Date(event.date.seconds * 1000).toLocaleDateString()
                : event.date 
                  ? new Date(event.date).toLocaleDateString()
                  : 'Date TBD'
              }
            </Text>
          </View>
          <View style={styles.eventCardMetaItem}>
            <Ionicons name="location-outline" size={16} color={theme.accent} />
            <Text style={[styles.eventCardMetaText, { color: theme.textSecondary }]} numberOfLines={1}>
              {event.venue}
            </Text>
          </View>
          <View style={styles.eventCardMetaItem}>
            <Ionicons name="people-outline" size={16} color={theme.accent} />
            <Text style={[styles.eventCardMetaText, { color: theme.textSecondary }]}>
              {event.registrationCount || 0} registered
            </Text>
          </View>
        </View>
        
        {/* Quick Actions */}
        <View style={[styles.eventCardActions, { borderTopColor: theme.border }]}>
          <TouchableOpacity
            style={[styles.eventCardActionButton, { backgroundColor: theme.cardBackground }]}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedEvent(event);
              loadEventRegistrations(event.id);
            }}
          >
            <Ionicons name="people" size={16} color={theme.accent} />
            <Text style={[styles.eventCardActionText, { color: theme.accent }]}>Attendees</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.eventCardActionButton, { backgroundColor: theme.cardBackground }]}
            onPress={(e) => {
              e.stopPropagation();
              navigation.navigate('ManageEvents');
            }}
          >
            <Ionicons name="settings" size={16} color={theme.accent} />
            <Text style={[styles.eventCardActionText, { color: theme.accent }]}>Manage</Text>
          </TouchableOpacity>
        </View>
      </View>
    </AnimatedCard>
  );

  const RegistrationModal = () => (
    <Modal
      visible={selectedEvent && registrations.length > 0}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={() => setSelectedEvent(null)}>
            <Text style={styles.modalCancel}>Close</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>
            {selectedEvent?.title} - Registrations
          </Text>
          <TouchableOpacity onPress={() => handleExportData(selectedEvent?.id)}>
            <Text style={styles.modalExport}>Export</Text>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={registrations}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.registrationItem}>
              <View style={styles.registrationInfo}>
                <Text style={styles.registrationName}>{item.userName}</Text>
                <Text style={styles.registrationEmail}>{item.userEmail}</Text>
                <Text style={styles.registrationDate}>
                  Registered: {item.registeredAt && item.registeredAt.seconds 
                    ? new Date(item.registeredAt.seconds * 1000).toLocaleDateString()
                    : item.registeredAt 
                      ? new Date(item.registeredAt).toLocaleDateString()
                      : 'Date unknown'
                  }
                </Text>
              </View>
              <View style={styles.registrationStatus}>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: item.status === 'attended' ? colors.success : colors.warning }
                ]}>
                  <Text style={styles.statusText}>
                    {item.status === 'attended' ? 'Attended' : 'Registered'}
                  </Text>
                </View>
                {item.status !== 'attended' && (
                  <TouchableOpacity
                    style={styles.markAttendedButton}
                    onPress={() => recordAttendance(selectedEvent.id, item.userId, 'manual')}
                  >
                    <Text style={styles.markAttendedText}>Mark Attended</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
          contentContainerStyle={styles.registrationsList}
        />
      </SafeAreaView>
    </Modal>
  );

  return (
    <GradientBackground>
      <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['top']}>
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshing={loading}
          onRefresh={loadHostData}
        >
          {/* Header */}
          <AnimatedCard style={styles.header}>
            <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Host Dashboard</Text>
            <TouchableOpacity
              style={[styles.createEventButton, { backgroundColor: theme.accent }]}
              onPress={() => navigation.navigate('CreateEvent')}
            >
              <Ionicons name="add" size={20} color={theme.white} />
              <Text style={[styles.createEventText, { color: theme.white }]}>Create Event</Text>
            </TouchableOpacity>
          </AnimatedCard>

          {/* Stats Section */}
          <View style={styles.statsSection}>
            <StatsCard
              title="Total Events"
              value={stats.totalEvents}
              icon="calendar-outline"
              color={colors.primary}
            />
            <StatsCard
              title="Upcoming"
              value={stats.upcomingEvents}
              icon="time-outline"
              color={colors.warning}
            />
            <StatsCard
              title="Registrations"
              value={stats.totalRegistrations}
              icon="people-outline"
              color={colors.success}
            />
            <StatsCard
              title="Attendance"
              value={stats.totalAttendance}
              icon="checkmark-circle-outline"
              color={colors.info}
            />
          </View>

          {/* Active Events - Attendance Available */}
          <View style={styles.activeEventsSection}>
            <Text style={styles.sectionTitle}>Active Events</Text>
            <Text style={styles.sectionSubtitle}>Attendance tracking is available for these events</Text>
            
            {/* Example Active Event */}
            <View style={styles.activeEventCard}>
              <View style={styles.activeEventHeader}>
                <View style={styles.activeEventInfo}>
                  <Text style={styles.activeEventTitle}>Tech Innovation Summit 2025</Text>
                  <Text style={styles.activeEventDate}>Today • 2:00 PM - 6:00 PM</Text>
                  <Text style={styles.activeEventVenue}>Main Auditorium</Text>
                </View>
                <View style={styles.liveIndicator}>
                  <View style={styles.liveDot} />
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
              </View>
              
              <View style={styles.activeEventStats}>
                <View style={styles.activeStatItem}>
                  <Text style={styles.activeStatNumber}>45</Text>
                  <Text style={styles.activeStatLabel}>Registered</Text>
                </View>
                <View style={styles.activeStatItem}>
                  <Text style={styles.activeStatNumber}>32</Text>
                  <Text style={styles.activeStatLabel}>Checked In</Text>
                </View>
                <View style={styles.activeStatItem}>
                  <Text style={styles.activeStatNumber}>71%</Text>
                  <Text style={styles.activeStatLabel}>Attendance</Text>
                </View>
              </View>
              
              <View style={styles.activeEventActions}>
                <TouchableOpacity
                  style={styles.attendanceButton}
                  onPress={() => setShowQRScanner(true)}
                >
                  <Ionicons name="qr-code" size={20} color={colors.white} />
                  <Text style={styles.attendanceButtonText}>Scan Attendance</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.viewRegistrationsButton}
                  onPress={() => {
                    // Mock event for demonstration
                    const mockEvent = {
                      id: 'demo-event-1',
                      title: 'Tech Innovation Summit 2025',
                      date: new Date(),
                    };
                    setSelectedEvent(mockEvent);
                    // Load mock registrations
                    setRegistrations([
                      {
                        id: '1',
                        userName: 'John Doe',
                        userEmail: 'john@example.com',
                        registeredAt: { seconds: Date.now() / 1000 },
                        status: 'attended',
                        userId: 'user1'
                      },
                      {
                        id: '2',
                        userName: 'Jane Smith',
                        userEmail: 'jane@example.com',
                        registeredAt: { seconds: Date.now() / 1000 },
                        status: 'registered',
                        userId: 'user2'
                      },
                      {
                        id: '3',
                        userName: 'Mike Johnson',
                        userEmail: 'mike@example.com',
                        registeredAt: { seconds: Date.now() / 1000 },
                        status: 'attended',
                        userId: 'user3'
                      }
                    ]);
                  }}
                >
                  <Ionicons name="people" size={20} color={colors.primary} />
                  <Text style={styles.viewRegistrationsText}>View Attendees</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Recent Events */}
          <View style={styles.recentEvents}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>My Events</Text>
              <TouchableOpacity onPress={() => navigation.navigate('ManageEvents')}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            
            {hostedEvents.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="calendar-outline" size={64} color={colors.textSecondary} />
                <Text style={styles.emptyStateTitle}>No events yet</Text>
                <Text style={styles.emptyStateText}>
                  Create your first event to get started
                </Text>
                <TouchableOpacity
                  style={styles.createFirstEventButton}
                  onPress={() => navigation.navigate('CreateEvent')}
                >
                  <Text style={styles.createFirstEventText}>Create Event</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                {hostedEvents.slice(0, 5).map((event) => (
                  <EventManagementCard key={event.id} event={event} />
                ))}
              </View>
            )}
          </View>
        </ScrollView>

        {/* QR Scanner Modal */}
        {showQRScanner && (
          <QRCodeScanner
            visible={showQRScanner}
            onScan={handleQRScan}
            onClose={() => setShowQRScanner(false)}
          />
        )}

        <RegistrationModal />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingTop: spacing.xl,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  headerTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: typography.h2.fontWeight,
    color: colors.textPrimary,
  },
  createEventButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  createEventText: {
    color: colors.cardBackground,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  statsSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.md,
    gap: spacing.sm,
  },
  statsCard: {
    flex: 1,
    minWidth: '45%',
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    margin: spacing.xs,
  },
  statsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  statsInfo: {
    flex: 1,
  },
  statsValue: {
    fontSize: typography.h2.fontSize,
    fontWeight: typography.h2.fontWeight,
    color: colors.textPrimary,
  },
  statsTitle: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  activeEventsSection: {
    padding: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  activeEventCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.success,
    marginBottom: spacing.md,
  },
  activeEventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  activeEventInfo: {
    flex: 1,
  },
  activeEventTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  activeEventDate: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  activeEventVenue: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    marginRight: spacing.xs,
  },
  liveText: {
    fontSize: typography.caption.fontSize,
    color: colors.white,
    fontWeight: 'bold',
  },
  activeEventStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background,
    borderRadius: 12,
  },
  activeStatItem: {
    alignItems: 'center',
  },
  activeStatNumber: {
    fontSize: typography.h2.fontSize,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  activeStatLabel: {
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  activeEventActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  attendanceButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  attendanceButtonText: {
    fontSize: typography.body.fontSize,
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  viewRegistrationsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  viewRegistrationsText: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  recentEvents: {
    padding: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  seeAllText: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyStateTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  emptyStateText: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  createFirstEventButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  createFirstEventText: {
    color: colors.cardBackground,
    fontWeight: '600',
  },
  eventCard: {
    marginBottom: spacing.md,
    overflow: 'hidden',
    marginHorizontal: 0,
  },
  eventImageContainer: {
    position: 'relative',
    height: 120,
  },
  eventImagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventStatusBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  eventStatusText: {
    fontSize: typography.caption.fontSize,
    color: colors.white,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  eventCardContent: {
    padding: spacing.md,
  },
  eventCardTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  eventCardMeta: {
    marginBottom: spacing.sm,
  },
  eventCardMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  eventCardMetaText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
    flex: 1,
  },
  eventCardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  eventCardActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  eventCardActionText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.primary,
    marginLeft: spacing.xs,
    fontWeight: '500',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalCancel: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
  },
  modalTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  modalExport: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  registrationsList: {
    padding: spacing.md,
  },
  registrationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.sm,
  },
  registrationInfo: {
    flex: 1,
  },
  registrationName: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  registrationEmail: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  registrationDate: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  registrationStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
    marginBottom: spacing.xs,
  },
  statusText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.cardBackground,
    fontWeight: '600',
  },
  markAttendedButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  markAttendedText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.cardBackground,
    fontWeight: '600',
  },
});

export default HostSettingsScreen;