/**
 * Storage Service - AsyncStorage wrapper for persisting data
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  SELECTED_LINES: '@MyTransitLive:selectedLines',
  ONBOARDING_COMPLETE: '@MyTransitLive:onboardingComplete',
  EXPO_PUSH_TOKEN: '@MyTransitLive:expoPushToken',
  NOTIFICATION_PREFERENCES: '@MyTransitLive:notificationPreferences',
};

class StorageService {
  /**
   * Save selected transit lines
   * @param {string[]} linesCodes - Array of line codes (e.g., ['MRT_KJ', 'LRT_AG'])
   */
  async saveSelectedLines(lineCodes) {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.SELECTED_LINES,
        JSON.stringify(lineCodes)
      );
      return true;
    } catch (error) {
      console.error('Error saving selected lines:', error);
      return false;
    }
  }

  /**
   * Get selected transit lines
   * @returns {Promise<string[]>} Array of line codes
   */
  async getSelectedLines() {
    try {
      const lines = await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_LINES);
      return lines ? JSON.parse(lines) : [];
    } catch (error) {
      console.error('Error getting selected lines:', error);
      return [];
    }
  }

  /**
   * Mark onboarding as complete
   */
  async setOnboardingComplete(complete = true) {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.ONBOARDING_COMPLETE,
        JSON.stringify(complete)
      );
      return true;
    } catch (error) {
      console.error('Error setting onboarding status:', error);
      return false;
    }
  }

  /**
   * Check if onboarding is complete
   * @returns {Promise<boolean>}
   */
  async isOnboardingComplete() {
    try {
      const complete = await AsyncStorage.getItem(
        STORAGE_KEYS.ONBOARDING_COMPLETE
      );
      return complete === 'true';
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return false;
    }
  }

  /**
   * Save Expo push token
   * @param {string} token
   */
  async saveExpoPushToken(token) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.EXPO_PUSH_TOKEN, token);
      return true;
    } catch (error) {
      console.error('Error saving push token:', error);
      return false;
    }
  }

  /**
   * Get saved Expo push token
   * @returns {Promise<string|null>}
   */
  async getExpoPushToken() {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.EXPO_PUSH_TOKEN);
    } catch (error) {
      console.error('Error getting push token:', error);
      return null;
    }
  }

  /**
   * Save notification preferences
   * @param {Object} preferences
   */
  async saveNotificationPreferences(preferences) {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.NOTIFICATION_PREFERENCES,
        JSON.stringify(preferences)
      );
      return true;
    } catch (error) {
      console.error('Error saving notification preferences:', error);
      return false;
    }
  }

  /**
   * Get notification preferences
   * @returns {Promise<Object>}
   */
  async getNotificationPreferences() {
    try {
      const prefs = await AsyncStorage.getItem(
        STORAGE_KEYS.NOTIFICATION_PREFERENCES
      );
      return prefs
        ? JSON.parse(prefs)
        : {
            enabled: true,
            soundEnabled: true,
            vibrationEnabled: true,
          };
    } catch (error) {
      console.error('Error getting notification preferences:', error);
      return {
        enabled: true,
        soundEnabled: true,
        vibrationEnabled: true,
      };
    }
  }

  /**
   * Clear all stored data (for debugging/reset)
   */
  async clearAll() {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }
}

export default new StorageService();
