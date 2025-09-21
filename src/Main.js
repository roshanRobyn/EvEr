import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './contexts/AuthContext';
import { EventsProvider } from './contexts/EventsContext';
import { useTheme } from './contexts/ThemeContext';
import AppNavigator from './navigation/AppNavigator';
import LoadingScreen from './components/LoadingScreen';

const Main = () => {
  const { loading, theme } = useTheme();

  // Wait for theme to be fully loaded and available
  if (loading || !theme) {
    return <LoadingScreen message="Loading theme..." />;
  }

  return (
    <AuthProvider>
      <EventsProvider>
        <AppNavigator /> 
        <StatusBar style="auto" />
      </EventsProvider>
    </AuthProvider>
  );
};

export default Main;