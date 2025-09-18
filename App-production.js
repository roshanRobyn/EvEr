import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { AuthProvider } from './src/contexts/FirebaseAuthContext';
import { EventsProvider } from './src/contexts/FirebaseEventsContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <EventsProvider>
            <AppNavigator />
            <StatusBar style="auto" />
          </EventsProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}