import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { colors, typography, spacing } from '../styles/theme';
import GradientBackground from '../components/GradientBackground';
import AnimatedCard from '../components/AnimatedCard';

const SettingsScreen = ({ navigation }) => {
  const { logout, user } = useAuth();
  const { isDarkMode, toggleTheme, theme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          }
        }
      ]
    );
  };

  const handleChangePassword = () => {
    Alert.alert(
      'Change Password',
      'This feature will be available in the next update.',
      [{ text: 'OK' }]
    );
  };

  const SettingItem = ({ title, subtitle, onPress, rightComponent, icon }) => (
    <TouchableOpacity 
      style={[
        styles.settingItem,
        isDarkMode && { 
          backgroundColor: theme.cardBackgroundGlass,
          borderBottomColor: theme.border 
        }
      ]} 
      onPress={onPress}
    >
      <View style={styles.settingLeft}>
        <Ionicons 
          name={icon} 
          size={24} 
          color={isDarkMode ? theme.accent : colors.primary} 
        />
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, { color: theme.textPrimary }]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, { color: theme.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {rightComponent || (
        <Ionicons 
          name="chevron-forward" 
          size={20} 
          color={isDarkMode ? theme.accent : colors.textSecondary} 
        />
      )}
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Account Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
              Account
            </Text>
            
            <AnimatedCard style={styles.sectionCard}>
              <SettingItem
                title="Change Password"
                subtitle="Update your account password"
                icon="lock-closed-outline"
                onPress={handleChangePassword}
              />
            </AnimatedCard>
          </View>

          {/* Appearance Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
              Appearance
            </Text>
            
            <AnimatedCard style={styles.sectionCard}>
              <SettingItem
                title="Dark Mode"
                subtitle={isDarkMode ? 'Dark theme enabled' : 'Light theme enabled'}
                icon="moon-outline"
                rightComponent={
                  <Switch
                    value={isDarkMode}
                    onValueChange={toggleTheme}
                    trackColor={{ 
                      false: isDarkMode ? theme.border : colors.border, 
                      true: isDarkMode ? theme.accent : colors.primary 
                    }}
                    thumbColor={theme.white}
                  />
                }
              />
            </AnimatedCard>
          </View>

          {/* Notifications Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
              Notifications
            </Text>
            
            <AnimatedCard style={styles.sectionCard}>
              <SettingItem
                title="Push Notifications"
                subtitle="Receive notifications about events"
                icon="notifications-outline"
                rightComponent={
                  <Switch
                    value={notifications}
                    onValueChange={setNotifications}
                    trackColor={{ 
                      false: isDarkMode ? theme.border : colors.border, 
                      true: isDarkMode ? theme.accent : colors.primary 
                    }}
                    thumbColor={theme.white}
                  />
                }
              />
              
              <SettingItem
                title="Email Updates"
                subtitle="Receive email updates about events"
                icon="mail-outline"
                rightComponent={
                  <Switch
                    value={emailUpdates}
                    onValueChange={setEmailUpdates}
                    trackColor={{ 
                      false: isDarkMode ? theme.border : colors.border, 
                      true: isDarkMode ? theme.accent : colors.primary 
                    }}
                    thumbColor={theme.white}
                  />
                }
              />
            </AnimatedCard>
          </View>

          {/* Support Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
              Support
            </Text>
            
            <AnimatedCard style={styles.sectionCard}>
              <SettingItem
                title="Help & Support"
                subtitle="Get help and contact support"
                icon="help-circle-outline"
                onPress={() => navigation.navigate('Help')}
              />
              
              <SettingItem
                title="About"
                subtitle="App version and information"
                icon="information-circle-outline"
                onPress={() => navigation.navigate('About')}
              />
            </AnimatedCard>
          </View>

          {/* Account Actions */}
          <View style={styles.section}>
            <AnimatedCard>
              <TouchableOpacity 
                style={[
                  styles.logoutButton,
                  isDarkMode && { 
                    backgroundColor: 'rgba(255, 69, 58, 0.1)',
                    borderColor: theme.error 
                  }
                ]} 
                onPress={handleLogout}
              >
                <Ionicons name="log-out-outline" size={24} color={colors.error} />
                <Text style={[styles.logoutText, { color: colors.error }]}>
                  Logout
                </Text>
              </TouchableOpacity>
            </AnimatedCard>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <Text style={[styles.userInfoText, { color: theme.textSecondary }]}>
              Logged in as: {user?.email}
            </Text>
            <Text style={[styles.userInfoText, { color: theme.textSecondary }]}>
              Version: 1.0.0
            </Text>
          </View>
        </ScrollView>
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
  section: {
    marginVertical: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  sectionCard: {
    marginHorizontal: spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  settingTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  settingSubtitle: {
    fontSize: typography.bodySmall.fontSize,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.error,
  },
  logoutText: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginLeft: spacing.md,
  },
  userInfo: {
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  userInfoText: {
    fontSize: typography.bodySmall.fontSize,
    marginBottom: spacing.xs,
    opacity: 0.8,
  },
});

export default SettingsScreen;