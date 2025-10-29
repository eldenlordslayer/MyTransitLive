/**
 * SettingsScreen - App settings and preferences
 */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import useStore from '../store/useStore';
import storageService from '../services/storageService';
import notificationService from '../services/notificationService';

const SettingsScreen = ({ navigation }) => {
  const { theme, toggleTheme, expoPushToken, setIsOnboardingComplete } = useStore();

  const handleResetApp = () => {
    Alert.alert(
      'Reset App',
      'This will clear all your settings and selected lines. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await storageService.clearAll();
            await notificationService.cancelAllNotifications();
            setIsOnboardingComplete(false);
            navigation.replace('Onboarding');
          },
        },
      ]
    );
  };

  const handleTestNotification = async () => {
    await notificationService.scheduleLocalNotification({
      title: 'Test Notification',
      body: 'This is a test notification from MyTransitLive',
      data: { test: true },
    });

    Alert.alert(
      'Test Notification Sent',
      'A test notification has been sent.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color="#007AFF"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleTestNotification}
          >
            <View style={styles.settingLeft}>
              <MaterialCommunityIcons
                name="bell-ring"
                size={22}
                color="#007AFF"
              />
              <Text style={styles.settingText}>Test Notification</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#C7C7CC"
            />
          </TouchableOpacity>

          {expoPushToken && (
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Push Token</Text>
              <Text style={styles.infoValue} numberOfLines={2}>
                {expoPushToken}
              </Text>
            </View>
          )}
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>APPEARANCE</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={toggleTheme}
          >
            <View style={styles.settingLeft}>
              <MaterialCommunityIcons
                name={theme === 'light' ? 'weather-sunny' : 'weather-night'}
                size={22}
                color="#007AFF"
              />
              <Text style={styles.settingText}>
                Theme: {theme === 'light' ? 'Light' : 'Dark'}
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#C7C7CC"
            />
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT</Text>

          <View style={styles.infoCard}>
            <Text style={styles.aboutText}>
              MyTransitLive provides real-time transit alerts for RapidKL services in Malaysia.
            </Text>
            <Text style={styles.versionText}>Version 1.0.0</Text>
          </View>
        </View>

        {/* Advanced Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ADVANCED</Text>

          <TouchableOpacity
            style={[styles.settingItem, styles.dangerItem]}
            onPress={handleResetApp}
          >
            <View style={styles.settingLeft}>
              <MaterialCommunityIcons
                name="refresh"
                size={22}
                color="#FF3B30"
              />
              <Text style={[styles.settingText, styles.dangerText]}>
                Reset App
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#C7C7CC"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    paddingHorizontal: 20,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 16,
  },
  dangerItem: {
    backgroundColor: '#fff',
  },
  dangerText: {
    color: '#FF3B30',
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 4,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 13,
    color: '#000',
    fontFamily: 'monospace',
  },
  aboutText: {
    fontSize: 15,
    color: '#3C3C43',
    lineHeight: 22,
    marginBottom: 12,
  },
  versionText: {
    fontSize: 13,
    color: '#8E8E93',
  },
});

export default SettingsScreen;
