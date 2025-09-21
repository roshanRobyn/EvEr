import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { colors, typography } from '../styles/theme';
import CustomTabBar from '../components/CustomTabBar';

// Import screens
import HomeScreen from '../screens/main/HomeScreen';
import ExploreScreen from '../screens/main/ExploreScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import HostSettingsScreen from '../screens/main/HostSettingsScreen';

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
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
      />
      
      <Tab.Screen 
        name="Explore" 
        component={ExploreScreen}
      />
      
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
      />
      
      {isClubAdmin() && (
        <Tab.Screen 
          name="Host" 
          component={HostSettingsScreen}
        />
      )}
    </Tab.Navigator>
  );
};

export default TabNavigator;