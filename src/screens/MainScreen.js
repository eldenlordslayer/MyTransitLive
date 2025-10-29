/**
 * MainScreen - Main screen showing selected lines and active alerts
 */
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import LineSelector from '../components/LineSelector';
import AlertCard from '../components/AlertCard';
import TransportLines from '../constants/transportLines';
import useStore from '../store/useStore';
import storageService from '../services/storageService';

const MainScreen = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [showLineSelection, setShowLineSelection] = useState(false);

  const {
    selectedLines,
    setSelectedLines,
    addLine,
    removeLine,
    alerts,
    clearUnreadCount,
  } = useStore();

  const allLines = Object.values(TransportLines);

  // Load selected lines on mount
  useEffect(() => {
    loadSelectedLines();
    clearUnreadCount();
  }, []);

  const loadSelectedLines = async () => {
    const lines = await storageService.getSelectedLines();
    setSelectedLines(lines);
  };

  // Handle line toggle
  const handleLineToggle = async (lineCode) => {
    let updatedLines;
    if (selectedLines.includes(lineCode)) {
      removeLine(lineCode);
      updatedLines = selectedLines.filter((code) => code !== lineCode);
    } else {
      addLine(lineCode);
      updatedLines = [...selectedLines, lineCode];
    }

    // Save to storage
    await storageService.saveSelectedLines(updatedLines);
  };

  // Handle refresh
  const onRefresh = async () => {
    setRefreshing(true);
    // TODO: Fetch latest alerts from backend
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // Filter alerts by selected lines
  const relevantAlerts = alerts.filter((alert) =>
    selectedLines.includes(alert.lineCode)
  );

  const activeAlerts = relevantAlerts.filter((alert) => alert.isActive);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>MyTransitLive</Text>
          <Text style={styles.headerSubtitle}>
            {selectedLines.length} line{selectedLines.length !== 1 ? 's' : ''}{' '}
            monitored
          </Text>
        </View>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <MaterialCommunityIcons name="cog" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* My Lines Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Lines</Text>
            <TouchableOpacity
              onPress={() => setShowLineSelection(!showLineSelection)}
            >
              <Text style={styles.editButton}>
                {showLineSelection ? 'Done' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>

          {selectedLines.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="train-variant"
                size={48}
                color="#C7C7CC"
              />
              <Text style={styles.emptyStateText}>
                No lines selected. Tap Edit to add lines.
              </Text>
            </View>
          ) : showLineSelection ? (
            // Show all lines for selection
            allLines.map((line) => (
              <LineSelector
                key={line.code}
                line={line}
                isSelected={selectedLines.includes(line.code)}
                onToggle={() => handleLineToggle(line.code)}
              />
            ))
          ) : (
            // Show only selected lines
            allLines
              .filter((line) => selectedLines.includes(line.code))
              .map((line) => (
                <View key={line.code} style={styles.selectedLineCard}>
                  <View
                    style={[
                      styles.lineColorBar,
                      { backgroundColor: line.color },
                    ]}
                  />
                  <MaterialCommunityIcons
                    name={line.icon}
                    size={24}
                    color={line.color}
                    style={styles.lineIcon}
                  />
                  <View style={styles.lineCardInfo}>
                    <Text style={styles.lineCardName}>{line.name}</Text>
                    <Text style={styles.lineCardType}>{line.type}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusIndicator,
                      {
                        backgroundColor: activeAlerts.some(
                          (a) => a.lineCode === line.code
                        )
                          ? '#FF3B30'
                          : '#34C759',
                      },
                    ]}
                  />
                </View>
              ))
          )}
        </View>

        {/* Active Alerts Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Active Alerts
              {activeAlerts.length > 0 && (
                <Text style={styles.alertCount}> ({activeAlerts.length})</Text>
              )}
            </Text>
          </View>

          {activeAlerts.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="check-circle"
                size={48}
                color="#34C759"
              />
              <Text style={styles.emptyStateText}>
                All systems operational
              </Text>
              <Text style={styles.emptyStateSubtext}>
                No active alerts for your lines
              </Text>
            </View>
          ) : (
            activeAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onPress={() =>
                  navigation.navigate('AlertDetail', { alert })
                }
              />
            ))
          )}
        </View>

        {/* Recent Alerts Section */}
        {relevantAlerts.filter((alert) => !alert.isActive).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Alerts</Text>
            {relevantAlerts
              .filter((alert) => !alert.isActive)
              .slice(0, 5)
              .map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onPress={() =>
                    navigation.navigate('AlertDetail', { alert })
                  }
                />
              ))}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  settingsButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  alertCount: {
    color: '#8E8E93',
  },
  editButton: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  selectedLineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  lineColorBar: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  lineIcon: {
    marginRight: 12,
  },
  lineCardInfo: {
    flex: 1,
  },
  lineCardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  lineCardType: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 16,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#C7C7CC',
    marginTop: 4,
    textAlign: 'center',
  },
});

export default MainScreen;
