/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
};

/**
 * Convert degrees to radians
 */
const toRad = (degrees) => {
  return degrees * (Math.PI / 180);
};

/**
 * Format distance for display
 * Returns "X.X km" or "X m" if less than 1 km
 */
export const formatDistance = (distanceInKm) => {
  if (distanceInKm < 1) {
    return `${Math.round(distanceInKm * 1000)} m`;
  }
  return `${distanceInKm.toFixed(1)} km`;
};

/**
 * Calculate walking time based on distance
 * Assumes average walking speed of 5 km/h
 */
export const calculateWalkingTime = (distanceInKm) => {
  const walkingSpeedKmh = 5;
  const timeInHours = distanceInKm / walkingSpeedKmh;
  const timeInMinutes = Math.round(timeInHours * 60);
  
  return timeInMinutes;
};

/**
 * Format walking time for display
 */
export const formatWalkingTime = (distanceInKm) => {
  const minutes = calculateWalkingTime(distanceInKm);
  
  if (minutes < 1) {
    return '< 1 min walk';
  } else if (minutes === 1) {
    return '1 min walk';
  } else {
    return `${minutes} min walk`;
  }
};

/**
 * Sort locations by distance from user
 */
export const sortByDistance = (locations, userLat, userLon) => {
  return locations
    .map(location => ({
      ...location,
      distance: calculateDistance(userLat, userLon, location.latitude, location.longitude),
    }))
    .sort((a, b) => a.distance - b.distance);
};

/**
 * Filter locations within radius
 */
export const filterByRadius = (locations, userLat, userLon, radiusKm = 5) => {
  return locations.filter(location => {
    const distance = calculateDistance(userLat, userLon, location.latitude, location.longitude);
    return distance <= radiusKm;
  });
};

export default {
  calculateDistance,
  formatDistance,
  calculateWalkingTime,
  formatWalkingTime,
  sortByDistance,
  filterByRadius,
};
