/**
 * AlertDetailScreen - Detailed view of a transit alert
 */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import TransportLines from '../constants/transportLines';

const AlertDetailScreen = ({ route, navigation }) => {
  const { alert } = route.params;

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
  const line = Object.values(TransportLines).find(
    (l) => l.code === alert.lineCode
  );

  const handleOpenSource = () => {
    if (alert.sourceUrl) {
      Linking.openURL(alert.sourceUrl);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color="#007AFF"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alert Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Alert Status Banner */}
        <View
          style={[
            styles.statusBanner,
            { backgroundColor: severityColor + '20', borderLeftColor: severityColor },
          ]}
        >
          <MaterialCommunityIcons
            name={alertIcon}
            size={32}
            color={severityColor}
          />
          <View style={styles.statusInfo}>
            <Text style={[styles.alertType, { color: severityColor }]}>
              {alert.alertType}
            </Text>
            {alert.isActive && (
              <View
                style={[
                  styles.activeBadge,
                  { backgroundColor: severityColor },
                ]}
              >
                <Text style={styles.activeBadgeText}>ACTIVE NOW</Text>
              </View>
            )}
          </View>
        </View>

        {/* Line Information */}
        {line && (
          <View style={styles.lineCard}>
            <View
              style={[styles.lineColorBar, { backgroundColor: line.color }]}
            />
            <MaterialCommunityIcons
              name={line.icon}
              size={28}
              color={line.color}
              style={styles.lineIcon}
            />
            <View style={styles.lineInfo}>
              <Text style={styles.lineName}>{line.name}</Text>
              <Text style={styles.lineType}>
                {line.type} • {line.operator}
              </Text>
            </View>
          </View>
        )}

        {/* Alert Title */}
        <Text style={styles.title}>{alert.title}</Text>

        {/* Alert Description */}
        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionLabel}>Description</Text>
          <Text style={styles.description}>{alert.description}</Text>
        </View>

        {/* Timeline Information */}
        <View style={styles.timelineCard}>
          <View style={styles.timelineItem}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={20}
              color="#8E8E93"
            />
            <View style={styles.timelineInfo}>
              <Text style={styles.timelineLabel}>Reported</Text>
              <Text style={styles.timelineValue}>
                {format(new Date(alert.createdAt), 'MMM d, yyyy • h:mm a')}
              </Text>
            </View>
          </View>

          {alert.resolvedAt && (
            <View style={styles.timelineItem}>
              <MaterialCommunityIcons
                name="check-circle-outline"
                size={20}
                color="#34C759"
              />
              <View style={styles.timelineInfo}>
                <Text style={styles.timelineLabel}>Resolved</Text>
                <Text style={styles.timelineValue}>
                  {format(new Date(alert.resolvedAt), 'MMM d, yyyy • h:mm a')}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Source Information */}
        {alert.source && (
          <View style={styles.sourceCard}>
            <Text style={styles.sourceLabel}>Source</Text>
            <View style={styles.sourceRow}>
              <Text style={styles.sourceText}>{alert.source}</Text>
              {alert.sourceUrl && (
                <TouchableOpacity
                  style={styles.sourceLink}
                  onPress={handleOpenSource}
                >
                  <Text style={styles.sourceLinkText}>View Source</Text>
                  <MaterialCommunityIcons
                    name="open-in-new"
                    size={16}
                    color="#007AFF"
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  statusInfo: {
    marginLeft: 16,
    flex: 1,
  },
  alertType: {
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  activeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 8,
  },
  activeBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  lineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  lineColorBar: {
    width: 4,
    height: 44,
    borderRadius: 2,
    marginRight: 12,
  },
  lineIcon: {
    marginRight: 12,
  },
  lineInfo: {
    flex: 1,
  },
  lineName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  lineType: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginHorizontal: 16,
    marginBottom: 16,
    lineHeight: 32,
  },
  descriptionCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  descriptionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#000',
    lineHeight: 24,
  },
  timelineCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timelineInfo: {
    marginLeft: 12,
    flex: 1,
  },
  timelineLabel: {
    fontSize: 13,
    color: '#8E8E93',
    marginBottom: 2,
  },
  timelineValue: {
    fontSize: 15,
    color: '#000',
    fontWeight: '500',
  },
  sourceCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
  },
  sourceLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  sourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sourceText: {
    fontSize: 15,
    color: '#000',
    fontWeight: '500',
  },
  sourceLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sourceLinkText: {
    fontSize: 15,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default AlertDetailScreen;
