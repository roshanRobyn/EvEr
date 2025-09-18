import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEvents } from '../contexts/EventsContext';
import { useTheme } from '../contexts/ThemeContext';
import AnimatedCard from './AnimatedCard';

const EventCard = ({ event, onPress, showRegistrationCount = false }) => {
  const { isRegisteredForEvent } = useEvents();
  const { theme, isDarkMode } = useTheme();
  const isRegistered = isRegisteredForEvent(event.id);

  const formatDate = (dateInput) => {
    try {
      let date;
      if (dateInput && dateInput.seconds) {
        // Firestore timestamp
        date = new Date(dateInput.seconds * 1000);
      } else if (dateInput) {
        // Regular date string or Date object
        date = new Date(dateInput);
      } else {
        return 'Date TBD';
      }
      
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Date TBD';
    }
  };

  const formatTime = (timeString) => {
    try {
      const [hours, minutes] = timeString.split(':');
      const date = new Date();
      date.setHours(parseInt(hours), parseInt(minutes));
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return timeString;
    }
  };

  const getEventTypeColor = (type) => {
    const colors = {
      'Workshop': '#FF6B6B',
      'Competition': '#4ECDC4',
      'Social': '#45B7D1',
      'Academic': '#96CEB4',
      'Sports': '#FFEAA7',
      'Cultural': '#DDA0DD',
      'Technical': '#98D8C8'
    };
    return colors[type] || '#007AFF';
  };

  return (
    <AnimatedCard 
      onPress={onPress}
      style={[
        styles.card,
        isDarkMode && { backgroundColor: theme.cardBackgroundGlass }
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={styles.eventInfo}>
          <Text style={[styles.eventTitle, { color: theme.textPrimary }]} numberOfLines={2}>
            {event.event_name}
          </Text>
          {event.type_of_event && (
            <View style={[
              styles.typeTag, 
              { backgroundColor: getEventTypeColor(event.type_of_event) }
            ]}>
              <Text style={styles.typeText}>{event.type_of_event}</Text>
            </View>
          )}
        </View>
        {isRegistered && (
          <View style={[
            styles.registeredBadge,
            isDarkMode && { backgroundColor: 'rgba(76, 175, 80, 0.2)' }
          ]}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
          </View>
        )}
      </View>

      <View style={styles.eventDetails}>
        <View style={styles.detailRow}>
          <Ionicons 
            name="calendar-outline" 
            size={16} 
            color={isDarkMode ? theme.accent : "#666"} 
          />
          <Text style={[styles.detailText, { color: theme.textSecondary }]}>
            {formatDate(event.date)}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons 
            name="time-outline" 
            size={16} 
            color={isDarkMode ? theme.accent : "#666"} 
          />
          <Text style={[styles.detailText, { color: theme.textSecondary }]}>
            {formatTime(event.time)}
          </Text>
        </View>

        {event.venue && (
          <View style={styles.detailRow}>
            <Ionicons 
              name="location-outline" 
              size={16} 
              color={isDarkMode ? theme.accent : "#666"} 
            />
            <Text style={[styles.detailText, { color: theme.textSecondary }]} numberOfLines={1}>
              {event.venue}
            </Text>
          </View>
        )}

        {showRegistrationCount && (
          <View style={styles.detailRow}>
            <Ionicons 
              name="people-outline" 
              size={16} 
              color={isDarkMode ? theme.accent : "#666"} 
            />
            <Text style={[styles.detailText, { color: theme.textSecondary }]}>
              {event.currentRegistrationsCount || 0} registered
              {event.maxRegistrations && ` / ${event.maxRegistrations}`}
            </Text>
          </View>
        )}
      </View>

      {event.hashtags && event.hashtags.length > 0 && (
        <View style={styles.hashtagContainer}>
          {event.hashtags.slice(0, 3).map((tag, index) => (
            <View key={index} style={[
              styles.hashtag,
              isDarkMode && { backgroundColor: theme.purpleLight }
            ]}>
              <Text style={[
                styles.hashtagText, 
                { color: isDarkMode ? theme.accent : '#007AFF' }
              ]}>
                #{tag}
              </Text>
            </View>
          ))}
          {event.hashtags.length > 3 && (
            <Text style={[styles.moreHashtags, { color: theme.textSecondary }]}>
              +{event.hashtags.length - 3}
            </Text>
          )}
        </View>
      )}

      <View style={[
        styles.cardFooter,
        isDarkMode && { borderTopColor: theme.border }
      ]}>
        <Text style={[styles.tapHint, { color: theme.textSecondary }]}>
          Tap to view details
        </Text>
        <Ionicons 
          name="chevron-forward" 
          size={16} 
          color={isDarkMode ? theme.accent : "#999"} 
        />
      </View>
    </AnimatedCard>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 24, // Increased border radius
    padding: 20,
    minHeight: 200,
    maxHeight: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 }, // Increased shadow offset
    shadowOpacity: 0.15, // Increased shadow opacity
    shadowRadius: 12, // Increased shadow radius
    elevation: 8, // Increased elevation for Android
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  eventInfo: {
    flex: 1,
    marginRight: 12,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    lineHeight: 24,
  },
  typeTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  registeredBadge: {
    backgroundColor: '#E8F5E8',
    padding: 8,
    borderRadius: 20,
  },
  eventDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    flex: 1,
  },
  hashtagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: 16,
  },
  hashtag: {
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 4,
  },
  hashtagText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  moreHashtags: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  tapHint: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default EventCard;