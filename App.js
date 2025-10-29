/**
 * App.js - Main Entry Point
 * Simplified notification-first transit alert app
 */
import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

// Import navigation
import AppNavigator from './src/navigation/AppNavigator';

// Import services and store
import storageService from './src/services/storageService';
import notificationService from './src/services/notificationService';
import useStore from './src/store/useStore';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Onboarding');

  const {
    setSelectedLines,
    setExpoPushToken,
    setIsOnboardingComplete,
    addAlert,
    incrementUnreadCount,
  } = useStore();

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Check if onboarding is complete
      const onboardingComplete = await storageService.isOnboardingComplete();

      if (onboardingComplete) {
        // Load user preferences
        const selectedLines = await storageService.getSelectedLines();
        const expoPushToken = await storageService.getExpoPushToken();

        setSelectedLines(selectedLines);
        if (expoPushToken) {
          setExpoPushToken(expoPushToken);
        }
        setIsOnboardingComplete(true);

        // Setup notification listeners
        notificationService.setupNotificationListeners(
          (notification) => {
            // Handle notification received while app is open
            console.log('Notification received:', notification);
            const data = notification.request.content.data;

            // Add alert to store if it has alert data
            if (data.alert) {
              addAlert(data.alert);
              incrementUnreadCount();
            }
          },
          (response) => {
            // Handle notification tapped
            console.log('Notification tapped:', response);
            // Navigation will be handled by the screen
          }
        );

        // Check for notification that opened the app
        const lastNotificationResponse =
          await notificationService.getLastNotificationResponse();
        if (lastNotificationResponse) {
          console.log('App opened from notification:', lastNotificationResponse);
        }

        setInitialRoute('Main');
      }
    } catch (error) {
      console.error('Error initializing app:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator initialRoute={initialRoute} />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
  },
});
