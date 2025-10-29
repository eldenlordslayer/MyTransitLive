/**
 * Notification Service - Handles Expo Push Notifications
 */
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import storageService from './storageService';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

class NotificationService {
  constructor() {
    this.notificationListener = null;
    this.responseListener = null;
  }

  /**
   * Register for push notifications and get token
   * @returns {Promise<string|null>} Expo push token
   */
  async registerForPushNotifications() {
    let token = null;

    // Set up Android notification channel
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('transit-alerts', {
        name: 'Transit Alerts',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
        sound: 'default',
        enableVibrate: true,
      });
    }

    // Check if running on physical device
    if (Device.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Failed to get push token for push notification!');
        return null;
      }

      try {
        // Get project ID from app config
        const projectId =
          Constants?.expoConfig?.extra?.eas?.projectId ??
          Constants?.easConfig?.projectId;

        if (!projectId) {
          console.warn('Project ID not found - using development mode');
          // In development, we can still use local notifications
          token = 'development-token';
        } else {
          token = (
            await Notifications.getExpoPushTokenAsync({
              projectId,
            })
          ).data;
        }

        console.log('Expo Push Token:', token);

        // Save token to storage
        await storageService.saveExpoPushToken(token);
      } catch (error) {
        console.error('Error getting push token:', error);
        token = null;
      }
    } else {
      console.log('Must use physical device for Push Notifications');
    }

    return token;
  }

  /**
   * Schedule a local notification immediately
   * @param {Object} notification
   */
  async scheduleLocalNotification({
    title,
    body,
    data = {},
    sound = true,
    badge = 1,
  }) {
    try {
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: sound ? 'default' : null,
          badge,
          categoryIdentifier: 'transit-alert',
        },
        trigger: null, // null means immediate delivery
      });

      console.log('Local notification scheduled:', notificationId);
      return notificationId;
    } catch (error) {
      console.error('Error scheduling local notification:', error);
      return null;
    }
  }

  /**
   * Schedule a notification for a specific time
   * @param {Object} notification
   * @param {number} seconds - Delay in seconds
   */
  async scheduleDelayedNotification(
    { title, body, data = {}, sound = true, badge = 1 },
    seconds
  ) {
    try {
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: sound ? 'default' : null,
          badge,
          categoryIdentifier: 'transit-alert',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds,
          repeats: false,
        },
      });

      console.log('Delayed notification scheduled:', notificationId);
      return notificationId;
    } catch (error) {
      console.error('Error scheduling delayed notification:', error);
      return null;
    }
  }

  /**
   * Cancel a scheduled notification
   * @param {string} notificationId
   */
  async cancelNotification(notificationId) {
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      return true;
    } catch (error) {
      console.error('Error canceling notification:', error);
      return false;
    }
  }

  /**
   * Cancel all scheduled notifications
   */
  async cancelAllNotifications() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      return true;
    } catch (error) {
      console.error('Error canceling all notifications:', error);
      return false;
    }
  }

  /**
   * Set up notification listeners
   * @param {Function} onNotificationReceived - Called when notification is received while app is open
   * @param {Function} onNotificationTapped - Called when user taps a notification
   */
  setupNotificationListeners(onNotificationReceived, onNotificationTapped) {
    // Listen for notifications received while app is foregrounded
    this.notificationListener =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log('Notification received:', notification);
        if (onNotificationReceived) {
          onNotificationReceived(notification);
        }
      });

    // Listen for user interactions with notifications
    this.responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log('Notification response:', response);
        if (onNotificationTapped) {
          onNotificationTapped(response);
        }
      });
  }

  /**
   * Remove notification listeners
   */
  removeNotificationListeners() {
    if (this.notificationListener) {
      this.notificationListener.remove();
      this.notificationListener = null;
    }

    if (this.responseListener) {
      this.responseListener.remove();
      this.responseListener = null;
    }
  }

  /**
   * Get last notification response (useful for deep linking)
   * @returns {Promise<Object|null>}
   */
  async getLastNotificationResponse() {
    try {
      const response = await Notifications.getLastNotificationResponseAsync();
      return response;
    } catch (error) {
      console.error('Error getting last notification response:', error);
      return null;
    }
  }

  /**
   * Set badge count (iOS only)
   * @param {number} count
   */
  async setBadgeCount(count) {
    try {
      await Notifications.setBadgeCountAsync(count);
      return true;
    } catch (error) {
      console.error('Error setting badge count:', error);
      return false;
    }
  }

  /**
   * Clear badge count
   */
  async clearBadgeCount() {
    return this.setBadgeCount(0);
  }

  /**
   * Get all scheduled notifications
   * @returns {Promise<Array>}
   */
  async getAllScheduledNotifications() {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error getting scheduled notifications:', error);
      return [];
    }
  }
}

export default new NotificationService();
