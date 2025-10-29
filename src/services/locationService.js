// Location Service
// Handles user location and permissions

import * as Location from 'expo-location';

/**
 * Request location permissions
 */
export const requestLocationPermission = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false;
  }
};

/**
 * Get current user location
 */
export const getCurrentLocation = async () => {
  try {
    // Check if permission is granted
    const { status } = await Location.getForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      const granted = await requestLocationPermission();
      if (!granted) {
        throw new Error('Location permission not granted');
      }
    }
    
    // Get location
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      accuracy: location.coords.accuracy,
    };
  } catch (error) {
    console.error('Error getting location:', error);
    throw error;
  }
};

/**
 * Watch user location (for real-time updates)
 */
export const watchLocation = async (callback) => {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      throw new Error('Location permission not granted');
    }
    
    const subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Balanced,
        distanceInterval: 100, // Update every 100 meters
        timeInterval: 10000, // Update every 10 seconds
      },
      (location) => {
        callback({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          accuracy: location.coords.accuracy,
        });
      }
    );
    
    return subscription;
  } catch (error) {
    console.error('Error watching location:', error);
    throw error;
  }
};

/**
 * Check if location services are enabled
 */
export const isLocationEnabled = async () => {
  try {
    return await Location.hasServicesEnabledAsync();
  } catch (error) {
    console.error('Error checking location services:', error);
    return false;
  }
};

/**
 * Get default location (Kuala Lumpur city center)
 */
export const getDefaultLocation = () => {
  return {
    latitude: 3.1390,
    longitude: 101.6869,
    accuracy: null,
  };
};

export default {
  requestLocationPermission,
  getCurrentLocation,
  watchLocation,
  isLocationEnabled,
  getDefaultLocation,
};
