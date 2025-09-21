import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
  Animated
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEvents } from '../../contexts/EventsContext';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import EventCard from '../../components/EventCard';
import LoadingState from '../../components/LoadingState';
import GradientBackground from '../../components/GradientBackground';
import EnhancedButton from '../../components/EnhancedButton';
import TabScreenWrapper from '../../components/TabScreenWrapper';

const HomeScreen = ({ navigation }) => {
  const { events, loading, refreshEvents } = useEvents();
  const { user, userRole } = useAuth();
  const { theme, isDarkMode } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshEvents();
    setRefreshing(false);
  };

  const handleEventPress = (event) => {
    navigation.navigate('EventDetails', { event });
  };

  const renderEventCard = ({ item }) => (
    <EventCard 
      event={item} 
      onPress={() => handleEventPress(item)}
      showRegistrationCount={userRole === 'club_lead' || userRole === 'admin'}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons 
        name="calendar-outline" 
        size={64} 
        color={isDarkMode ? theme.textSecondary : "#ccc"} 
      />
      <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
        No Events Yet
      </Text>
      <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
        Check back later for exciting campus events!
      </Text>
      <EnhancedButton
        title="Refresh"
        variant="primary"
        onPress={onRefresh}
        style={styles.refreshButton}
      />
    </View>
  );

  const renderHeader = () => (
    <View style={[
      styles.header,
      isDarkMode && { backgroundColor: theme.cardBackgroundGlass }
    ]}>
      <View>
        <Text style={[styles.greeting, { color: theme.textPrimary }]}>
          Hello, {user?.displayName || 'Student'}! 👋
        </Text>
        <Text style={[styles.subGreeting, { color: theme.textSecondary }]}>
          Discover amazing events happening around you
        </Text>
      </View>
      {userRole === 'club_lead' && (
        <View style={[
          styles.roleIndicator,
          isDarkMode && { 
            backgroundColor: 'rgba(255, 215, 0, 0.1)',
            borderColor: '#FFD700'
          }
        ]}>
          <Ionicons name="star" size={16} color="#FFD700" />
          <Text style={[
            styles.roleText, 
            isDarkMode && { color: '#FFD700' }
          ]}>
            Club Lead
          </Text>
        </View>
      )}
    </View>
  );

  if (loading && events.length === 0) {
    return (
      <GradientBackground>
        <LoadingState message="Loading events..." />
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <TabScreenWrapper>
        <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['top']}>
          <FlatList
            data={events}
            renderItem={renderEventCard}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={renderHeader}
            ListEmptyComponent={renderEmptyState}
            refreshControl={
              <RefreshControl 
                refreshing={refreshing} 
                onRefresh={onRefresh}
                colors={[isDarkMode ? theme.accent : '#007AFF']}
                tintColor={isDarkMode ? theme.accent : '#007AFF'}
              />
            }
            contentContainerStyle={events.length === 0 ? styles.emptyContentContainer : styles.contentContainer}
            showsVerticalScrollIndicator={false}
          />
        </SafeAreaView>
      </TabScreenWrapper>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  emptyContentContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 60, // Increased top padding further
    backgroundColor: 'transparent', // Changed to transparent
    marginBottom: 10,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 20,
  },
  greeting: {
    fontSize: 28, // Increased font size
    fontWeight: 'bold',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.2)', // Darker shadow
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4, // Increased shadow radius
  },
  subGreeting: {
    fontSize: 16,
    opacity: 0.8,
  },
  roleIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8DC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  roleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B8860B',
    marginLeft: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 50, // Added padding to the bottom
  },
  emptyTitle: {
    fontSize: 28, // Increased font size
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center', // Centered the text
  },
  emptyText: {
    fontSize: 18, // Increased font size
    textAlign: 'center',
    lineHeight: 26, // Increased line height
    marginBottom: 30,
    opacity: 0.8,
  },
  refreshButton: {
    marginTop: 10,
  },
});

export default HomeScreen;