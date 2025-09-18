import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

// Import navigators and components
import TabNavigator from './TabNavigator';
import LoadingScreen from '../components/LoadingScreen';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginInfoScreen from '../screens/LoginInfoScreen';

// Stack Screens
import EventDetailsScreen from '../screens/EventDetailsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import HelpScreen from '../screens/HelpScreen';
import AboutScreen from '../screens/AboutScreen';
import CreateEventScreen from '../screens/main/CreateEventScreen';
import ManageEventsScreen from '../screens/main/ManageEventsScreen';
import AnalyticsScreen from '../screens/main/AnalyticsScreen';

const Stack = createStackNavigator();

// Main App Navigator
const AppNavigator = () => {
  const { user, loading } = useAuth();
  const { theme, isDarkMode } = useTheme();

  if (loading) {
    return <LoadingScreen message="Initializing EvEi..." />;
  }

  const screenOptions = {
    headerShown: false,
    cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
    transitionSpec: {
      open: {
        animation: 'timing',
        config: {
          duration: 300,
        },
      },
      close: {
        animation: 'timing',
        config: {
          duration: 250,
        },
      },
    },
  };

  const modalScreenOptions = {
    cardStyleInterpolator: CardStyleInterpolators.forModalPresentationIOS,
    transitionSpec: {
      open: {
        animation: 'timing',
        config: {
          duration: 400,
        },
      },
      close: {
        animation: 'timing',
        config: {
          duration: 300,
        },
      },
    },
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={screenOptions}>
          {user ? (
            // Authenticated screens
            <>
              <Stack.Screen 
                name="MainTabs" 
                component={TabNavigator}
                options={{
                  cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
              />
              <Stack.Screen 
                name="EventDetails" 
                component={EventDetailsScreen}
                options={{
                  headerShown: true,
                  title: 'Event Details',
                  headerStyle: { 
                    backgroundColor: isDarkMode ? 'rgba(45, 27, 105, 0.95)' : '#007AFF',
                    borderBottomWidth: isDarkMode ? 1 : 0,
                    borderBottomColor: isDarkMode ? theme.border : 'transparent'
                  },
                  headerTintColor: '#fff',
                  headerTitleStyle: { fontWeight: 'bold' },
                  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}
              />
              <Stack.Screen 
                name="Settings" 
                component={SettingsScreen}
                options={{
                  headerShown: true,
                  title: 'Settings',
                  headerStyle: { 
                    backgroundColor: isDarkMode ? 'rgba(45, 27, 105, 0.95)' : '#007AFF',
                    borderBottomWidth: isDarkMode ? 1 : 0,
                    borderBottomColor: isDarkMode ? theme.border : 'transparent'
                  },
                  headerTintColor: '#fff',
                  headerTitleStyle: { fontWeight: 'bold' },
                  ...modalScreenOptions,
                }}
              />
              <Stack.Screen 
                name="Help" 
                component={HelpScreen}
                options={{
                  headerShown: true,
                  title: 'Help & Support',
                  headerStyle: { 
                    backgroundColor: isDarkMode ? 'rgba(45, 27, 105, 0.95)' : '#007AFF',
                    borderBottomWidth: isDarkMode ? 1 : 0,
                    borderBottomColor: isDarkMode ? theme.border : 'transparent'
                  },
                  headerTintColor: '#fff',
                  headerTitleStyle: { fontWeight: 'bold' },
                  ...modalScreenOptions,
                }}
              />
              <Stack.Screen 
                name="About" 
                component={AboutScreen}
                options={{
                  headerShown: true,
                  title: 'About EvEi',
                  headerStyle: { 
                    backgroundColor: isDarkMode ? 'rgba(45, 27, 105, 0.95)' : '#007AFF',
                    borderBottomWidth: isDarkMode ? 1 : 0,
                    borderBottomColor: isDarkMode ? theme.border : 'transparent'
                  },
                  headerTintColor: '#fff',
                  headerTitleStyle: { fontWeight: 'bold' },
                  ...modalScreenOptions,
                }}
              />
              <Stack.Screen 
                name="CreateEvent" 
                component={CreateEventScreen}
                options={{
                  headerShown: false,
                  ...modalScreenOptions,
                }}
              />
              <Stack.Screen 
                name="ManageEvents" 
                component={ManageEventsScreen}
                options={{
                  headerShown: false,
                  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}
              />
              <Stack.Screen 
                name="Analytics" 
                component={AnalyticsScreen}
                options={{
                  headerShown: false,
                  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}
              />
            </>
          ) : (
            // Authentication screens
            <>
              <Stack.Screen 
                name="LoginInfo" 
                component={LoginInfoScreen}
                options={{
                  cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
              />
              <Stack.Screen 
                name="Welcome" 
                component={WelcomeScreen}
                options={{
                  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}
              />
              <Stack.Screen 
                name="Login" 
                component={LoginScreen}
                options={{
                  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}
              />
              <Stack.Screen 
                name="Register" 
                component={RegisterScreen}
                options={{
                  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});

export default AppNavigator;

  