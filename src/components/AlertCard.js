/**
 * AlertCard Component - Displays a transit alert with severity indicator
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { format } from 'date-fns';

const AlertCard = ({ alert, onPress }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return '#FF3B30';
      case 'HIGH':
        return '#FF9500';
      case 'MEDIUM':
        return '#FFCC00';
      case 'LOW':
        return '#34C759';
      default:
        return '#8E8E93';
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'DELAY':
        return 'clock-alert-outline';
      case 'DISRUPTION':
        return 'alert-circle-outline';
      case 'MAINTENANCE':
        return 'tools';
      case 'CLOSURE':
        return 'close-circle-outline';
      default:
        return 'information-outline';
    }
  };

  const severityColor = getSeverityColor(alert.severity);
  const alertIcon = getAlertIcon(alert.alertType);

  return (
    <TouchableOpacity
      style={[styles.container, { borderLeftColor: severityColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons
          name={alertIcon}
          size={20}
          color={severityColor}
        />
        <Text style={[styles.alertType, { color: severityColor }]}>
          {alert.alertType}
        </Text>
        <View style={styles.spacer} />
        {alert.isActive && (
          <View style={[styles.statusBadge, { backgroundColor: severityColor }]}>
            <Text style={styles.statusText}>ACTIVE</Text>
          </View>
        )}
      </View>

      {/* Title */}
      <Text style={styles.title} numberOfLines={2}>
        {alert.title}
      </Text>

      {/* Description */}
      <Text style={styles.description} numberOfLines={3}>
        {alert.description}
      </Text>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.lineTag}>
          <Text style={styles.lineCode}>{alert.lineCode}</Text>
        </View>
        <Text style={styles.timestamp}>
          {format(new Date(alert.createdAt), 'MMM d, h:mm a')}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertType: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  spacer: {
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
    lineHeight: 22,
  },
  description: {
    fontSize: 14,
    color: '#3C3C43',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lineTag: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  lineCode: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3C3C43',
  },
  timestamp: {
    fontSize: 12,
    color: '#8E8E93',
  },
});

export default AlertCard;
