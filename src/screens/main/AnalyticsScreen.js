import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../styles/theme';
import { useAuth } from '../../contexts/AuthContext';
import { db } from '../../config/firebase';

// Dimensions not currently used

const AnalyticsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    totalAttendance: 0,
    averageAttendanceRate: 0,
    upcomingEvents: 0,
    completedEvents: 0,
    recentEvents: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      // Fetch user's events
      const eventsSnapshot = await db.collection('events')
        .where('organizer.userId', '==', user.uid)
        .get();
      
      const events = eventsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Calculate analytics
      const now = new Date();
      const totalEvents = events.length;
      const upcomingEvents = events.filter(event => {
        if (!event.date) return false;
        const eventDate = event.date.seconds 
          ? new Date(event.date.seconds * 1000)
          : new Date(event.date);
        return eventDate > now && event.status === 'published';
      }).length;
      const completedEvents = events.filter(event => {
        if (!event.date) return event.status === 'completed';
        const eventDate = event.date.seconds 
          ? new Date(event.date.seconds * 1000)
          : new Date(event.date);
        return eventDate < now || event.status === 'completed';
      }).length;

      // Get total registrations
      let totalRegistrations = 0;
      let totalAttendance = 0;
      
      for (const event of events) {
        // Get registrations for this event
        const registrationsSnapshot = await db.collection('registrations')
          .where('eventId', '==', event.id)
          .get();
        
        const registrations = registrationsSnapshot.docs.length;
        totalRegistrations += registrations;

        // Get attendance for this event
        const attendanceSnapshot = await db.collection('attendance')
          .where('eventId', '==', event.id)
          .get();
        
        totalAttendance += attendanceSnapshot.docs.length;
      }

      const averageAttendanceRate = totalRegistrations > 0 
        ? Math.round((totalAttendance / totalRegistrations) * 100)
        : 0;

      // Get recent events (last 5)
      const recentEvents = events
        .sort((a, b) => new Date(b.createdAt.seconds * 1000) - new Date(a.createdAt.seconds * 1000))
        .slice(0, 5);

      setAnalytics({
        totalEvents,
        totalRegistrations,
        totalAttendance,
        averageAttendanceRate,
        upcomingEvents,
        completedEvents,
        recentEvents,
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color = colors.primary, subtitle }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>
        <View style={styles.statInfo}>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
          {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
        </View>
      </View>
    </View>
  );

  const EventItem = ({ event }) => (
    <TouchableOpacity 
      style={styles.eventItem}
      onPress={() => navigation.navigate('EventDetails', { eventId: event.id })}
    >
      <View style={styles.eventInfo}>
        <Text style={styles.eventTitle} numberOfLines={1}>{event.title}</Text>
        <Text style={styles.eventDate}>
          {event.date && event.date.seconds 
            ? new Date(event.date.seconds * 1000).toLocaleDateString()
            : event.date 
              ? new Date(event.date).toLocaleDateString()
              : 'Date TBD'
          }
        </Text>
        <View style={styles.eventStats}>
          <Text style={styles.eventStat}>
            {event.registrationCount || 0} registered
          </Text>
        </View>
      </View>
      <View style={[styles.eventStatus, { backgroundColor: getStatusColor(event.status) }]}>
        <Text style={styles.eventStatusText}>{event.status}</Text>
      </View>
    </TouchableOpacity>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return colors.success;
      case 'draft': return colors.warning;
      case 'cancelled': return colors.error;
      case 'completed': return colors.textSecondary;
      default: return colors.textSecondary;
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Analytics</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading analytics...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics</Text>
        <TouchableOpacity onPress={fetchAnalytics}>
          <Ionicons name="refresh" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overview Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsGrid}>
            <StatCard
              title="Total Events"
              value={analytics.totalEvents}
              icon="calendar-outline"
              color={colors.primary}
            />
            <StatCard
              title="Total Registrations"
              value={analytics.totalRegistrations}
              icon="people-outline"
              color={colors.success}
            />
            <StatCard
              title="Total Attendance"
              value={analytics.totalAttendance}
              icon="checkmark-circle-outline"
              color={colors.warning}
            />
            <StatCard
              title="Attendance Rate"
              value={`${analytics.averageAttendanceRate}%`}
              icon="trending-up-outline"
              color={colors.info}
            />
          </View>
        </View>

        {/* Event Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Event Status</Text>
          <View style={styles.statusGrid}>
            <StatCard
              title="Upcoming"
              value={analytics.upcomingEvents}
              icon="time-outline"
              color={colors.primary}
            />
            <StatCard
              title="Completed"
              value={analytics.completedEvents}
              icon="checkmark-done-outline"
              color={colors.success}
            />
          </View>
        </View>

        {/* Recent Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Events</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ManageEvents')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {analytics.recentEvents.length > 0 ? (
            analytics.recentEvents.map((event) => (
              <EventItem key={event.id} event={event} />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color={colors.textSecondary} />
              <Text style={styles.emptyText}>No events yet</Text>
              <TouchableOpacity
                style={styles.createButton}
                onPress={() => navigation.navigate('CreateEvent')}
              >
                <Text style={styles.createButtonText}>Create Your First Event</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('CreateEvent')}
            >
              <Ionicons name="add-circle-outline" size={32} color={colors.primary} />
              <Text style={styles.actionText}>Create Event</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('ManageEvents')}
            >
              <Ionicons name="settings-outline" size={32} color={colors.success} />
              <Text style={styles.actionText}>Manage Events</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: typography.h2.fontWeight,
    color: colors.text,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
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
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.text,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    fontWeight: '500',
  },
  statsGrid: {
    gap: 12,
  },
  statusGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: typography.h2.fontSize,
    fontWeight: 'bold',
    color: colors.text,
  },
  statTitle: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statSubtitle: {
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginTop: 2,
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  eventDate: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.primary,
    marginBottom: 4,
  },
  eventStats: {
    flexDirection: 'row',
  },
  eventStat: {
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  eventStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  eventStatusText: {
    fontSize: typography.caption.fontSize,
    color: colors.white,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    marginTop: 12,
    marginBottom: 16,
  },
  createButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  createButtonText: {
    fontSize: typography.body.fontSize,
    color: colors.white,
    fontWeight: '500',
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionText: {
    fontSize: typography.body.fontSize,
    color: colors.text,
    marginTop: 8,
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default AnalyticsScreen;