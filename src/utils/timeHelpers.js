import { formatDistanceToNow, format, differenceInMinutes, parseISO } from 'date-fns';

/**
 * Format a date to "X minutes ago" or "X hours ago"
 */
export const getTimeAgo = (date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

/**
 * Get minutes until arrival
 */
export const getMinutesUntil = (arrivalTime) => {
  const now = new Date();
  const arrival = typeof arrivalTime === 'string' ? parseISO(arrivalTime) : arrivalTime;
  return differenceInMinutes(arrival, now);
};

/**
 * Format arrival time display
 * Returns "Now" if less than 1 min, "X min" if less than 60 min, or time format
 */
export const formatArrivalTime = (arrivalTime) => {
  const minutes = getMinutesUntil(arrivalTime);
  
  if (minutes < 1) {
    return 'Now';
  } else if (minutes < 60) {
    return `${minutes} min`;
  } else {
    const arrival = typeof arrivalTime === 'string' ? parseISO(arrivalTime) : arrivalTime;
    return format(arrival, 'h:mm a');
  }
};

/**
 * Format time for display (e.g., "3:45 PM")
 */
export const formatTime = (date) => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'h:mm a');
};

/**
 * Format date for display (e.g., "Jan 15, 2025")
 */
export const formatDate = (date) => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMM d, yyyy');
};

/**
 * Format full date and time (e.g., "Jan 15, 2025 at 3:45 PM")
 */
export const formatDateTime = (date) => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, "MMM d, yyyy 'at' h:mm a");
};

/**
 * Get color based on arrival time
 */
export const getArrivalColor = (minutes) => {
  if (minutes < 3) return '#F44336'; // Red - Urgent
  if (minutes < 10) return '#FF9800'; // Orange - Soon
  return '#4CAF50'; // Green - Comfortable
};

/**
 * Check if time is past
 */
export const isPast = (date) => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateObj < new Date();
};

export default {
  getTimeAgo,
  getMinutesUntil,
  formatArrivalTime,
  formatTime,
  formatDate,
  formatDateTime,
  getArrivalColor,
  isPast,
};
