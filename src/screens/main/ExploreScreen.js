import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEvents } from '../../contexts/EventsContext';
import { useTheme } from '../../contexts/ThemeContext';
import EventCard from '../../components/EventCard';
import GradientBackground from '../../components/GradientBackground';
import AnimatedCard from '../../components/AnimatedCard';
import TabScreenWrapper from '../../components/TabScreenWrapper';
import { colors, typography, spacing } from '../../styles/theme';

const ExploreScreen = ({ navigation }) => {
  const { events, categories, loading, searchEvents, getEventsByCategory } = useEvents();
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'all',
    location: '',
    sortBy: 'date'
  });

  useEffect(() => {
    filterEvents();
  }, [events, searchQuery, selectedCategory, filters]);

  const filterEvents = () => {
    let filtered = [...events];

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(event =>
        (event.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (event.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (event.venue || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (event.tags || []).some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(event => event.category === selectedCategory);
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filters.dateRange) {
        case 'today':
          filterDate.setHours(23, 59, 59, 999);
          filtered = filtered.filter(event => {
            if (!event.date) return false;
            const eventDate = event.date.seconds 
              ? new Date(event.date.seconds * 1000)
              : new Date(event.date);
            return eventDate <= filterDate && eventDate >= now;
          });
          break;
        case 'week':
          filterDate.setDate(now.getDate() + 7);
          filtered = filtered.filter(event => {
            if (!event.date) return false;
            const eventDate = event.date.seconds 
              ? new Date(event.date.seconds * 1000)
              : new Date(event.date);
            return eventDate <= filterDate && eventDate >= now;
          });
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() + 1);
          filtered = filtered.filter(event => {
            if (!event.date) return false;
            const eventDate = event.date.seconds 
              ? new Date(event.date.seconds * 1000)
              : new Date(event.date);
            return eventDate <= filterDate && eventDate >= now;
          });
          break;
      }
    }

    // Location filter
    if (filters.location.trim()) {
      filtered = filtered.filter(event =>
        (event.venue || '').toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'date':
        filtered.sort((a, b) => {
          const dateA = a.date && a.date.seconds ? a.date.seconds : new Date(a.date || 0).getTime() / 1000;
          const dateB = b.date && b.date.seconds ? b.date.seconds : new Date(b.date || 0).getTime() / 1000;
          return dateA - dateB;
        });
        break;
      case 'popularity':
        filtered.sort((a, b) => (b.registrationCount || 0) - (a.registrationCount || 0));
        break;
      case 'title':
        filtered.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
        break;
    }

    setFilteredEvents(filtered);
  };

  const CategoryChip = ({ category, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        { backgroundColor: theme.cardBackground, borderColor: theme.border },
        isSelected && [styles.categoryChipSelected, { backgroundColor: theme.accent, borderColor: theme.accent }]
      ]}
      onPress={onPress}
    >
      <Text style={[
        styles.categoryChipText,
        { color: theme.textPrimary },
        isSelected && [styles.categoryChipTextSelected, { color: theme.white }]
      ]}>
        {category.name || category}
      </Text>
    </TouchableOpacity>
  );

  const FilterModal = () => (
    <Modal
      visible={showFilters}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.filterModal}>
        <View style={styles.filterHeader}>
          <TouchableOpacity onPress={() => setShowFilters(false)}>
            <Text style={styles.filterCancel}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.filterTitle}>Filters</Text>
          <TouchableOpacity onPress={() => setShowFilters(false)}>
            <Text style={styles.filterApply}>Apply</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.filterContent}>
          {/* Date Range Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Date Range</Text>
            {['all', 'today', 'week', 'month'].map(range => (
              <TouchableOpacity
                key={range}
                style={styles.filterOption}
                onPress={() => setFilters(prev => ({ ...prev, dateRange: range }))}
              >
                <Text style={styles.filterOptionText}>
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </Text>
                {filters.dateRange === range && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Location Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Location</Text>
            <TextInput
              style={styles.filterInput}
              placeholder="Enter location..."
              value={filters.location}
              onChangeText={(text) => setFilters(prev => ({ ...prev, location: text }))}
            />
          </View>

          {/* Sort By Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Sort By</Text>
            {[
              { key: 'date', label: 'Date' },
              { key: 'popularity', label: 'Popularity' },
              { key: 'title', label: 'Title' }
            ].map(sort => (
              <TouchableOpacity
                key={sort.key}
                style={styles.filterOption}
                onPress={() => setFilters(prev => ({ ...prev, sortBy: sort.key }))}
              >
                <Text style={styles.filterOptionText}>{sort.label}</Text>
                {filters.sortBy === sort.key && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  const renderEvent = ({ item }) => (
    <EventCard
      event={item}
      onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
    />
  );

  return (
    <GradientBackground>
      <TabScreenWrapper>
        <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['top']}>
        {/* Search Header */}
        <AnimatedCard style={[styles.searchHeader, { backgroundColor: theme.cardBackgroundGlass }]}>
          <View style={[styles.searchContainer, { 
            backgroundColor: 'rgba(255, 255, 255, 0.05)', 
            borderColor: 'transparent',
            borderWidth: 0
          }]}>
            <Ionicons name="search" size={20} color={theme.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={[styles.searchInput, { color: theme.textPrimary }]}
              placeholder="Search events..."
              placeholderTextColor={theme.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
            />
          </View>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setShowFilters(true)}
          >
            <Ionicons name="options" size={20} color={theme.accent} />
          </TouchableOpacity>
        </AnimatedCard>

        {/* Category Chips */}
        <View style={[styles.categoriesContainer, { backgroundColor: theme.cardBackgroundGlass }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContent}
            nestedScrollEnabled={true}
          >
            {categories.map(category => (
              <CategoryChip
                key={category.id}
                category={category}
                isSelected={selectedCategory === category.id}
                onPress={() => setSelectedCategory(category.id)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Results Header */}
        <View style={[styles.resultsHeader, { backgroundColor: theme.cardBackgroundGlass }]}>
          <Text style={[styles.resultsCount, { color: theme.textSecondary }]}>
            {filteredEvents.length} events found
          </Text>
        </View>

        {/* Events List */}
        <FlatList
          data={filteredEvents}
          renderItem={renderEvent}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.eventsList}
          showsVerticalScrollIndicator={false}
          refreshing={loading}
          onRefresh={() => {
            // Refresh events
          }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={64} color={theme.textSecondary} />
              <Text style={[styles.emptyStateTitle, { color: theme.textPrimary }]}>
                No events found
              </Text>
              <Text style={[styles.emptyStateText, { color: theme.textSecondary }]}>
                Try adjusting your search or filters
              </Text>
            </View>
          }
        />

        <FilterModal />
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
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingTop: spacing.xl, // Extra padding for safe area
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    marginRight: spacing.sm,
  },
  searchIcon: {
    marginRight: spacing.xs,
  },
  searchInput: {
    flex: 1,
    height: 44, // Better touch target
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    paddingVertical: 8,
  },
  filterButton: {
    padding: spacing.sm,
  },
  categoriesContainer: {
    backgroundColor: colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    maxHeight: 60, // Fixed height to prevent layout issues
  },
  categoriesContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    marginRight: spacing.sm,
    borderWidth: 1,
  },
  categoryChipSelected: {
    // Styles applied dynamically
  },
  categoryChipText: {
    fontSize: typography.bodySmall.fontSize,
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    // Styles applied dynamically
  },
  resultsHeader: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.cardBackground,
  },
  resultsCount: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  eventsList: {
    padding: spacing.md,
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
  },
  filterModal: {
    flex: 1,
    backgroundColor: colors.background,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterCancel: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
  },
  filterTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
  },
  filterApply: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  filterContent: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  filterSection: {
    marginVertical: spacing.md,
  },
  filterSectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterOptionText: {
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
  },
  filterInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    backgroundColor: colors.cardBackground,
    minHeight: 44, // Better touch target
  },
});

export default ExploreScreen;