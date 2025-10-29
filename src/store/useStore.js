// Simplified Global State Management using Zustand
// Focused on notification-first transit alerts
import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // Onboarding state
  isOnboardingComplete: false,
  setIsOnboardingComplete: (complete) => set({ isOnboardingComplete: complete }),

  // Selected transit lines
  selectedLines: [], // Array of line codes: ['MRT_KJ', 'LRT_AG', etc]
  setSelectedLines: (lines) => set({ selectedLines: lines }),
  addLine: (lineCode) =>
    set((state) => ({
      selectedLines: [...new Set([...state.selectedLines, lineCode])],
    })),
  removeLine: (lineCode) =>
    set((state) => ({
      selectedLines: state.selectedLines.filter((code) => code !== lineCode),
    })),
  isLineSelected: (lineCode) => {
    const { selectedLines } = get();
    return selectedLines.includes(lineCode);
  },

  // Transit alerts
  alerts: [], // Array of alert objects
  setAlerts: (alerts) => set({ alerts }),
  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts],
    })),
  removeAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== alertId),
    })),
  getActiveAlerts: () => {
    const { alerts } = get();
    return alerts.filter((alert) => alert.isActive);
  },
  getAlertsByLine: (lineCode) => {
    const { alerts } = get();
    return alerts.filter((alert) => alert.lineCode === lineCode);
  },

  // Notification state
  expoPushToken: null,
  setExpoPushToken: (token) => set({ expoPushToken: token }),
  notificationPermissionGranted: false,
  setNotificationPermissionGranted: (granted) =>
    set({ notificationPermissionGranted: granted }),

  // Loading state
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),

  // Error state
  error: null,
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  // Theme state
  theme: 'light',
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),

  // Unread alerts count
  unreadAlertsCount: 0,
  setUnreadAlertsCount: (count) => set({ unreadAlertsCount: count }),
  incrementUnreadCount: () =>
    set((state) => ({
      unreadAlertsCount: state.unreadAlertsCount + 1,
    })),
  clearUnreadCount: () => set({ unreadAlertsCount: 0 }),
}));

export default useStore;
