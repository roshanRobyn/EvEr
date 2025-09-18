import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { colors, typography } from '../styles/theme';

// Import screens
import HomeScreen from '../screens/main/HomeScreen';
import ExploreScreen from '../screens/main/ExploreScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import HostSettingsScreen from '../screens/main/HostSettingsScreen';
import DevelopmentScreen from '../screens/DevelopmentScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { isClubLead, userRole } = useAuth();
  const { theme, isDarkMode } = useTheme();
  
  // Fallback function if isClubLead is not available
  const isClubAdmin = () => {
    return isClubLead ? isClubLead() : (userRole === 'club_lead' || userRole === 'club_admin');
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Explore') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Host') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else if (route.name === 'Dev') {
            iconName = focused ? 'code-slash' : 'code-slash-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: isDarkMode ? theme.accent : colors.primary,
        tabBarInactiveTintColor: isDarkMode ? theme.textSecondary : colors.textSecondary,
        tabBarStyle: {
          backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.9)' : colors.cardBackground,
          borderTopColor: isDarkMode ? theme.border : colors.border,
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 20 : 8,
          height: Platform.OS === 'ios' ? 90 : 80,
          ...(isDarkMode && {
            shadowColor: theme.purple,
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          }),
        },
        tabBarLabelStyle: {
          fontSize: typography.bodySmall.fontSize,
          fontWeight: '500',
          marginTop: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Dev" 
        component={DevelopmentScreen}
        options={{
          tabBarLabel: 'Dev',
        }}
      />
      
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      
      <Tab.Screen 
        name="Explore" 
        component={ExploreScreen}
        options={{
          tabBarLabel: 'Explore',
        }}
      />
      
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
      
      {isClubAdmin() && (
        <Tab.Screen 
          name="Host" 
          component={HostSettingsScreen}
          options={{
            tabBarLabel: 'Host',
          }}
        />
      )}
    </Tab.Navigator>
  );
};

export default TabNavigator;