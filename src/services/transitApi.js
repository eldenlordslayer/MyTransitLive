// Transit API Service
// This is the main API service that switches between mock and real data

import { mockTransitAPI } from './mockTransitApi';

// Check if we should use mock data - you can configure this in .env
const USE_MOCK_DATA = process.env.USE_MOCK_DATA === 'true' || true; // Default to true

/**
 * Main Transit API
 * Automatically switches between mock and real API based on configuration
 */
export const transitAPI = {
  /**
   * Get nearby stations
   */
  async getNearbyStations(userLat, userLon, radiusKm = 5) {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.getNearbyStations(userLat, userLon, radiusKm);
    }
    
    // TODO: Replace with real API call when available
    // Example:
    // const response = await fetch(`${API_URL}/stations/nearby`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ latitude: userLat, longitude: userLon, radius: radiusKm })
    // });
    // return response.json();
    
    throw new Error('Real API not implemented yet');
  },
  
  /**
   * Get station arrivals
   */
  async getStationArrivals(stationId) {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.getStationArrivals(stationId);
    }
    
    // TODO: Replace with real API call
    throw new Error('Real API not implemented yet');
  },
  
  /**
   * Get service alerts
   */
  async getServiceAlerts() {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.getServiceAlerts();
    }
    
    // TODO: Replace with real API call
    throw new Error('Real API not implemented yet');
  },
  
  /**
   * Get all stations
   */
  async getAllStations() {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.getAllStations();
    }
    
    // TODO: Replace with real API call
    throw new Error('Real API not implemented yet');
  },
  
  /**
   * Get station by ID
   */
  async getStationById(stationId) {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.getStationById(stationId);
    }
    
    // TODO: Replace with real API call
    throw new Error('Real API not implemented yet');
  },
  
  /**
   * Search stations
   */
  async searchStations(query) {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.searchStations(query);
    }
    
    // TODO: Replace with real API call
    throw new Error('Real API not implemented yet');
  },
  
  /**
   * Plan route
   */
  async planRoute(fromStationId, toStationId) {
    if (USE_MOCK_DATA) {
      return mockTransitAPI.planRoute(fromStationId, toStationId);
    }
    
    // TODO: Replace with real API call
    throw new Error('Real API not implemented yet');
  },
};

export default transitAPI;
