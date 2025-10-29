// Mock Transit API Service
// This provides realistic mock data for development until real API access is available

import { TransportLines, ServiceStatus, AlertTypes, AlertSeverity } from '../constants/transportLines';

// Mock station data (subset of actual RapidKL stations)
const mockStations = [
  {
    id: 'station-kj1',
    stationCode: 'KJ1',
    name: 'Kajang',
    line: 'MRT_KJ',
    latitude: 2.9927,
    longitude: 101.7900,
    hasParking: true,
    hasElevator: true,
    isInterchange: false,
  },
  {
    id: 'station-kj10',
    stationCode: 'KJ10',
    name: 'KLCC',
    line: 'MRT_KJ',
    latitude: 3.1537,
    longitude: 101.7119,
    hasParking: false,
    hasElevator: true,
    isInterchange: false,
  },
  {
    id: 'station-kj15',
    stationCode: 'KJ15',
    name: 'Pasar Seni',
    line: 'MRT_KJ',
    latitude: 3.1442,
    longitude: 101.6966,
    hasParking: false,
    hasElevator: true,
    isInterchange: true,
  },
  {
    id: 'station-kj37',
    stationCode: 'KJ37',
    name: 'Kwasa Damansara',
    line: 'MRT_KJ',
    latitude: 3.1638,
    longitude: 101.5773,
    hasParking: true,
    hasElevator: true,
    isInterchange: false,
  },
  {
    id: 'station-ag1',
    stationCode: 'AG1',
    name: 'Ampang',
    line: 'LRT_AG',
    latitude: 3.1517,
    longitude: 101.7656,
    hasParking: true,
    hasElevator: false,
    isInterchange: false,
  },
];

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Generate realistic arrival times
const generateMockArrivals = (stationId, lineCode) => {
  const baseTime = new Date();
  const arrivals = [];
  const line = TransportLines[lineCode];
  
  // Generate next 5 arrivals (7-12 minutes apart)
  for (let i = 0; i < 5; i++) {
    const minutesUntilArrival = 3 + (i * 7) + Math.floor(Math.random() * 5);
    const arrivalTime = new Date(baseTime.getTime() + minutesUntilArrival * 60000);
    
    // Randomly assign delays
    const hasDelay = Math.random() > 0.85;
    const delayMinutes = hasDelay ? Math.floor(Math.random() * 8) + 2 : 0;
    
    arrivals.push({
      id: `arr-${stationId}-${i}`,
      stationId,
      lineCode: lineCode,
      lineName: line?.name || 'Unknown Line',
      lineColor: line?.color || '#999999',
      destination: i % 2 === 0 ? 'Kajang' : 'Kwasa Damansara',
      arrivalTime: arrivalTime.toISOString(),
      minutesUntilArrival,
      platform: Math.random() > 0.5 ? '1' : '2',
      status: hasDelay ? ServiceStatus.DELAYED : ServiceStatus.ON_TIME,
      delayMinutes,
      vehicleId: `T-${Math.floor(Math.random() * 1000)}`,
    });
  }
  
  return arrivals;
};

// Mock Transit API
export const mockTransitAPI = {
  /**
   * Get nearby stations based on user location
   */
  async getNearbyStations(userLat, userLon, radiusKm = 5) {
    await delay(500); // Simulate network delay
    
    // Calculate distances
    const stationsWithDistance = mockStations.map(station => {
      // Simple distance calculation (rough approximation)
      const distance = Math.sqrt(
        Math.pow(userLat - station.latitude, 2) + 
        Math.pow(userLon - station.longitude, 2)
      ) * 111; // Rough km conversion
      
      return {
        ...station,
        distance: parseFloat(distance.toFixed(2)),
      };
    });
    
    // Filter by radius and sort by distance
    return stationsWithDistance
      .filter(s => s.distance <= radiusKm)
      .sort((a, b) => a.distance - b.distance);
  },
  
  /**
   * Get live arrivals for a specific station
   */
  async getStationArrivals(stationId) {
    await delay(300); // Simulate network delay
    
    const station = mockStations.find(s => s.id === stationId || s.stationCode === stationId);
    if (!station) {
      return [];
    }
    
    return generateMockArrivals(station.id, station.line);
  },
  
  /**
   * Get service alerts
   */
  async getServiceAlerts() {
    await delay(400); // Simulate network delay
    
    // Randomly generate some alerts (30% chance)
    if (Math.random() > 0.7) {
      const alerts = [];
      
      // Add a random alert
      const randomAlert = {
        id: `alert-${Date.now()}`,
        type: AlertTypes.DELAY,
        severity: AlertSeverity.MEDIUM,
        lineCode: 'MRT_KJ',
        lineName: 'Kajang Line',
        affectedStations: ['KJ10', 'KJ15'],
        title: 'Minor delays expected',
        description: 'Train services experiencing 5-10 minute delays due to technical issues at KLCC station.',
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
        isActive: true,
      };
      
      alerts.push(randomAlert);
      
      return alerts;
    }
    
    return [];
  },
  
  /**
   * Get all stations
   */
  async getAllStations() {
    await delay(400);
    return mockStations;
  },
  
  /**
   * Get station details by ID
   */
  async getStationById(stationId) {
    await delay(200);
    return mockStations.find(s => s.id === stationId || s.stationCode === stationId);
  },
  
  /**
   * Search stations by name
   */
  async searchStations(query) {
    await delay(300);
    const lowerQuery = query.toLowerCase();
    return mockStations.filter(s => 
      s.name.toLowerCase().includes(lowerQuery) ||
      s.stationCode.toLowerCase().includes(lowerQuery)
    );
  },
  
  /**
   * Plan route between two stations (simplified)
   */
  async planRoute(fromStationId, toStationId) {
    await delay(800); // Simulate longer calculation time
    
    const fromStation = await this.getStationById(fromStationId);
    const toStation = await this.getStationById(toStationId);
    
    if (!fromStation || !toStation) {
      return { routes: [] };
    }
    
    // Mock simple route
    return {
      routes: [{
        id: 'route-1',
        duration: 25,
        transfers: 0,
        fare: 3.50,
        steps: [
          {
            type: 'TRANSIT',
            lineCode: fromStation.line,
            lineName: TransportLines[fromStation.line]?.name || 'Unknown Line',
            from: fromStation.name,
            to: toStation.name,
            departure: new Date(Date.now() + 5 * 60000).toISOString(),
            arrival: new Date(Date.now() + 30 * 60000).toISOString(),
            stops: 8,
          }
        ],
      }]
    };
  },
};

export default mockTransitAPI;
